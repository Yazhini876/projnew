"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { createAnnouncement, createVideo, createPdfResource, uploadPdfToStorage } from "@/lib/data/api";

export async function addAnnouncementAction(formData: FormData) {
  const title = formData.get("title") as string;
  const summary = formData.get("summary") as string;

  if (!title || !summary) {
    throw new Error("Missing title or summary");
  }

  await createAnnouncement({ title, summary });
  revalidatePath("/");
}

export async function addVideoAction(formData: FormData) {
  const title = formData.get("title") as string;
  const youtube_url = formData.get("youtube_url") as string;
  const category = formData.get("category") as string;

  if (!title || !youtube_url) {
    throw new Error("Missing title or youtube URL");
  }

  await createVideo({ title, youtube_url, category: category || undefined });
  revalidatePath("/");
}

export async function addPdfAction(formData: FormData) {
  const title = formData.get("title") as string;
  const file = formData.get("file") as File;
  const category = formData.get("category") as string;

  if (!title || !file || file.size === 0) {
    throw new Error("Missing title or file");
  }

  const pdf_url = await uploadPdfToStorage(file);
  await createPdfResource({ title, pdf_url, category: category || undefined });
  revalidatePath("/");
}

export async function addShlokaAction(formData: FormData) {
  const category = formData.get("category") as string;
  const subcategory = formData.get("subcategory") as string;
  const sub_subcategory = formData.get("sub_subcategory") as string;
  const video_title = formData.get("video_title") as string;
  const youtube_url = formData.get("youtube_url") as string;
  const pdf_url = formData.get("pdf_url") as string;

  if (!category || !video_title || !youtube_url) {
    throw new Error("Missing required fields");
  }

  let youtube_id = null;
  try {
    const parsedUrl = new URL(youtube_url);
    if (parsedUrl.hostname.includes('youtube.com')) {
      youtube_id = parsedUrl.searchParams.get('v');
    } else if (parsedUrl.hostname === 'youtu.be') {
      youtube_id = parsedUrl.pathname.slice(1);
    }
  } catch (e) {
    // Ignore invalid URL
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error("Missing Supabase URL or Service Key");
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  const { error } = await supabase.from('shlokas').insert({
    category,
    subcategory: subcategory || null,
    sub_subcategory: sub_subcategory || null,
    video_title,
    youtube_url,
    youtube_id,
    pdf_url: pdf_url || null,
    is_published: true
  });

  if (error) {
    throw new Error("Failed to insert shloka");
  }

  revalidatePath("/library");
  revalidatePath("/library/narayaneeyam");
}
