import * as XLSX from "xlsx";
import { createClient } from "@supabase/supabase-js";
import * as path from "path";
import * as fs from "fs";
import * as dotenv from "dotenv";
import { fileURLToPath } from "url";

// ESM-safe __dirname polyfill
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

// Load .env.local from project root
dotenv.config({ path: path.join(projectRoot, ".env.local") });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Missing Supabase credentials in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Normalize strings for fuzzy matching (lowercase and strip spaces/hyphens/underscores)
function normalize(str: string): string {
  if (!str) return "";
  return String(str).toLowerCase().replace(/[^a-z0-9]/g, "");
}

// Map possible Excel headers to exact Supabase 'videos' table columns
const FIELD_ALIASES: Record<string, string> = {
  category: "category",
  subcategory: "subcategory",
  subsubcategory: "sub_subcategory",
  sub_subcategory: "sub_subcategory",
  title: "title",
  videotitle: "title",
  youtubelink: "youtube_url",
  youtubeurl: "youtube_url",
  link: "youtube_url"
};

async function seed() {
  const filePath = path.join(projectRoot, "stotradhwani_videos.xlsx");

  if (!fs.existsSync(filePath)) {
    console.error(`❌ Excel file not found at:\n   ${filePath}`);
    process.exit(1);
  }

  console.log("📖 Reading Excel file...");
  const workbook = XLSX.readFile(filePath, { cellStyles: true });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];

  const range = XLSX.utils.decode_range(sheet["!ref"] || "A1:A1");
  console.log(`📌 Sheet "${sheetName}" range: A${range.s.r + 1} to ${XLSX.utils.encode_col(range.e.c)}${range.e.r + 1}`);

  // Find the header row by scanning rows for best matches
  let headerRowIndex = -1;
  let bestMatchCount = 0;
  let colIndexToField: Record<number, string> = {};

  for (let r = range.s.r; r <= range.e.r; r++) {
    const currentMapping: Record<number, string> = {};
    let matchCount = 0;

    for (let c = range.s.c; c <= range.e.c; c++) {
      const cellAddress = XLSX.utils.encode_cell({ r, c });
      const cell = sheet[cellAddress];
      if (cell && cell.v !== undefined) {
        const valStr = String(cell.v).trim();
        const norm = normalize(valStr);
        if (FIELD_ALIASES[norm]) {
          currentMapping[c] = FIELD_ALIASES[norm];
          matchCount++;
        }
      }
    }

    if (matchCount > bestMatchCount && matchCount >= 2) {
      bestMatchCount = matchCount;
      headerRowIndex = r;
      colIndexToField = currentMapping;
    }
  }

  if (headerRowIndex === -1) {
    console.error("❌ Could not find a valid header row in the Excel sheet.");
    process.exit(1);
  }

  console.log(`📌 Detected header row at Excel row ${headerRowIndex + 1} with mappings:`);
  for (const [colIdxStr, fieldName] of Object.entries(colIndexToField)) {
    const colLetter = XLSX.utils.encode_col(Number(colIdxStr));
    console.log(`   - Column ${colLetter}: mapped to database field "${fieldName}"`);
  }

  const records: any[] = [];
  let skippedEmptyRows = 0;
  let skippedInvalidRows = 0;

  console.log("Parsing data rows...");
  for (let r = headerRowIndex + 1; r <= range.e.r; r++) {
    const rowData: Record<string, any> = {
      category: null,
      subcategory: null,
      sub_subcategory: null,
      title: null,
      youtube_url: null,
      _rowNumber: r + 1 // Keep track of Excel row number for logging
    };

    let hasAnyData = false;

    for (let c = range.s.c; c <= range.e.c; c++) {
      const fieldName = colIndexToField[c];
      if (!fieldName) continue;

      const cellAddress = XLSX.utils.encode_cell({ r, c });
      const cell = sheet[cellAddress];

      if (!cell) continue;

      if (fieldName === "youtube_url") {
        if (cell.l && cell.l.Target) {
          rowData[fieldName] = String(cell.l.Target).trim();
          hasAnyData = true;
        } else if (cell.v !== undefined) {
          const val = String(cell.v).trim();
          rowData[fieldName] = val;
          if (val !== "") hasAnyData = true;
        }
      } else {
        if (cell.v !== undefined) {
          const val = String(cell.v).trim();
          rowData[fieldName] = val === "" ? null : val;
          if (val !== "") hasAnyData = true;
        }
      }
    }

    if (!hasAnyData) {
      skippedEmptyRows++;
      continue;
    }

    // Skip row if all mapped fields are empty
    const allEmpty = Object.keys(colIndexToField).every(c => {
      const fieldName = colIndexToField[Number(c)];
      return rowData[fieldName] === null || rowData[fieldName] === "";
    });
    if (allEmpty) {
      skippedEmptyRows++;
      continue;
    }

    // Validate minimum required fields
    if (!rowData.title) {
      console.warn(`⚠️ Row ${r + 1} skipped: Missing title`);
      skippedInvalidRows++;
      continue;
    }

    if (!rowData.youtube_url || rowData.youtube_url === "▶ Watch") {
      console.warn(`⚠️ Row ${r + 1} skipped: Missing or invalid YouTube URL ("${rowData.youtube_url}")`);
      skippedInvalidRows++;
      continue;
    }

    records.push(rowData);
  }

  console.log(`Parsed ${records.length} valid records (skipped ${skippedEmptyRows} empty rows, ${skippedInvalidRows} invalid rows).`);

  if (records.length === 0) {
    console.error("❌ No records to insert.");
    process.exit(1);
  }

  console.log("Starting upload to Supabase...");
  let successCount = 0;
  let failCount = 0;

  // Process rows one by one so a failure in one row doesn't break others
  for (const record of records) {
    const { _rowNumber, ...dbRecord } = record;

    try {
      const { error } = await supabase
        .from("videos")
        .insert([dbRecord]);

      if (error) {
        console.error(`❌ Row ${_rowNumber} failed to insert: ${error.message}`);
        console.error(`   Data details: ${JSON.stringify(dbRecord)}`);
        failCount++;
      } else {
        console.log(`✅ Row ${_rowNumber} inserted successfully: "${dbRecord.title}"`);
        successCount++;
      }
    } catch (err: any) {
      console.error(`❌ Row ${_rowNumber} threw exception during insert: ${err.message || err}`);
      console.error(`   Data details: ${JSON.stringify(dbRecord)}`);
      failCount++;
    }
  }

  console.log("\n====================================");
  console.log("🎉 Seed execution completed!");
  console.log(`   - Successful inserts: ${successCount}`);
  console.log(`   - Failed inserts:     ${failCount}`);
  console.log(`   - Total processed:    ${records.length}`);
  console.log("====================================");
}

seed().catch(err => {
  console.error("Fatal error during seeding:", err);
  process.exit(1);
});