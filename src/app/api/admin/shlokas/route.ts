import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token");
  if (!token || !verifyToken(token.value)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { title, slug, summary, metaLabel, hasSubShlokas, coverImageUrl, sections } = await request.json();

  try {
    // 1. Insert Shloka
    const { data: shlokaData, error: shlokaError } = await supabase
      .from("shlokas")
      .insert([{ title, slug, summary, meta_label: metaLabel, has_sub_shlokas: hasSubShlokas, cover_image_url: coverImageUrl }])
      .select()
      .single();

    if (shlokaError) throw shlokaError;
    const shlokaId = shlokaData.id;

    // 2. Insert Sections & Assets
    for (let i = 0; i < sections.length; i++) {
      const sec = sections[i];
      const { data: sectionData, error: sectionError } = await supabase
        .from("shloka_sections")
        .insert([{ shloka_id: shlokaId, title: sec.title, order_index: i }])
        .select()
        .single();
      
      if (sectionError) throw sectionError;
      const sectionId = sectionData.id;

      const assetsToInsert = [];
      if (sec.pdfUrl) {
        assetsToInsert.push({ section_id: sectionId, asset_type: "pdf", file_url: sec.pdfUrl });
      }
      if (sec.youtubeUrl) {
        assetsToInsert.push({ section_id: sectionId, asset_type: "youtube", file_url: sec.youtubeUrl });
      }

      if (assetsToInsert.length > 0) {
        const { error: assetsError } = await supabase.from("shloka_assets").insert(assetsToInsert);
        if (assetsError) throw assetsError;
      }
    }

    return NextResponse.json({ success: true, id: shlokaId });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
