import * as xlsx from 'xlsx';
import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';

// ── ESM-safe __dirname (tsx runs in ESM mode under esnext/bundler tsconfig) ──
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ── Load .env.local from project root regardless of CWD ──────────────────────
const projectRoot = path.resolve(__dirname, '..');
dotenv.config({ path: path.join(projectRoot, '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
// Prefer service-role key for server-side writes; fall back to anon key.
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials in .env.local');
  console.error('   Ensure NEXT_PUBLIC_SUPABASE_URL and at least');
  console.error('   NEXT_PUBLIC_SUPABASE_ANON_KEY are set.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// ── Extract YouTube video ID from a full URL ──────────────────────────────────
function extractYoutubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtube.com')) {
      return parsed.searchParams.get('v');
    }
    if (parsed.hostname === 'youtu.be') {
      return parsed.pathname.slice(1).split('?')[0];
    }
  } catch {
    // ignore invalid URLs
  }
  return null;
}

// ── Build a cell-address → hyperlink-URL lookup from the workbook sheet ──────
function buildHyperlinkMap(ws: xlsx.WorkSheet): Record<string, string> {
  const map: Record<string, string> = {};
  for (const addr of Object.keys(ws)) {
    const cell = ws[addr];
    if (cell && cell.l && cell.l.Target) {
      map[addr] = cell.l.Target as string;
    }
  }
  return map;
}

// ── Main seed function ────────────────────────────────────────────────────────
async function seed() {
  const filePath = path.join(projectRoot, 'stotradhwani_videos.xlsx');

  if (!fs.existsSync(filePath)) {
    console.error(`❌ Excel file not found at:\n   ${filePath}`);
    process.exit(1);
  }

  console.log('📖 Reading Excel file …');
  const workbook = xlsx.readFile(filePath, { cellStyles: true });
  const sheetName = workbook.SheetNames[0];
  const ws = workbook.Sheets[sheetName];

  // The sheet layout:
  //   Row 0 (index 0): title banner
  //   Row 1 (index 1): subtitle / stats
  //   Row 2 (index 2): blank
  //   Row 3 (index 3): headers  →  Category | Subcategory | Sub-subcategory | Video Title | YouTube Link
  //   Row 4+ (index 4+): data rows
  // We parse with header:1 (array mode) to get full row control.
  const raw = xlsx.utils.sheet_to_json<string[]>(ws, { header: 1 });

  // Build hyperlink map: column letter F (index 5) holds the YouTube links
  const hyperlinkMap = buildHyperlinkMap(ws);

  // Data starts at Excel row 5 (0-indexed row 4), which is raw[4]
  const DATA_START = 4;
  const COL_CATEGORY    = 0; // A
  const COL_SUBCATEGORY = 1; // B
  const COL_SUBSUB      = 2; // C
  const COL_TITLE       = 3; // D
  // Column E (index 4) is YouTube Link — but URLs are stored as hyperlinks

  const records: object[] = [];
  let skipped = 0;

  for (let i = DATA_START; i < raw.length; i++) {
    const row = raw[i];
    if (!row || row.length === 0) continue;

    const category    = String(row[COL_CATEGORY]    || '').trim();
    const subcategory = String(row[COL_SUBCATEGORY] || '').trim() || null;
    const subSub      = String(row[COL_SUBSUB]      || '').trim() || null;
    const videoTitle  = String(row[COL_TITLE]       || '').trim();

    if (!category || !videoTitle) {
      skipped++;
      continue;
    }

    // Excel row number = i + 1 (1-indexed); column F = index 5 → address like "F5"
    const excelRowNum = i + 1;
    // Column F is index 4 in the data but xlsx column F = letter F
    // The link column is column 5 (A=1,B=2,C=3,D=4,E=5,F=6) → "F"
    const linkAddr = `F${excelRowNum}`;
    const youtubeUrl = hyperlinkMap[linkAddr] || null;
    const youtubeId  = youtubeUrl ? extractYoutubeId(youtubeUrl) : null;

    records.push({
      category,
      subcategory,
      sub_subcategory: subSub,
      video_title: videoTitle,
      youtube_url: youtubeUrl || '',
      youtube_id: youtubeId,
      pdf_url: null,
      sort_order: i - DATA_START, // preserve original sheet order
      is_published: true,
    });
  }

  console.log(`✅ Parsed ${records.length} records (${skipped} skipped).`);

  if (records.length === 0) {
    console.error('❌ No records to insert. Check the Excel structure.');
    process.exit(1);
  }

  // ── Insert in batches to avoid payload size limits ────────────────────────
  const BATCH = 100;
  let inserted = 0;
  let errors   = 0;

  for (let start = 0; start < records.length; start += BATCH) {
    const batch = records.slice(start, start + BATCH);
    const { error } = await supabase.from('shlokas').insert(batch);

    if (error) {
      console.error(`❌ Batch ${Math.floor(start / BATCH) + 1} failed:`, error.message);
      errors++;
    } else {
      inserted += batch.length;
      process.stdout.write(`\r   Inserted ${inserted}/${records.length} …`);
    }
  }

  console.log(`\n\n🎉 Done! Inserted: ${inserted}  Errors: ${errors}`);
  if (errors > 0) {
    console.warn(
      '\n⚠️  Some batches failed. Common causes:\n' +
      '   1. RLS policy is blocking inserts (use service-role key).\n' +
      '   2. Table schema mismatch — run supabase-schema.sql first.\n' +
      '   3. Duplicate rows (try truncating the table before re-seeding).\n'
    );
  }
}

seed().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
