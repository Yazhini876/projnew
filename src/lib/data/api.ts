import { supabase } from "@/lib/supabase";

// Types
export interface Announcement {
  id: string;
  title: string;
  summary: string;
  created_at: string;
}

export interface Video {
  id: string;
  title: string;
  youtube_url: string;
  category: string | null;
  created_at: string;
}

export interface PdfResource {
  id: string;
  title: string;
  pdf_url: string;
  category: string | null;
  created_at: string;
}

// Announcements
export async function getAnnouncements() {
  const { data, error } = await supabase
    .from("announcements")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching announcements:", error);
    return [];
  }
  return data as Announcement[];
}

export async function createAnnouncement(data: { title: string; summary: string }) {
  const { data: newAnnouncement, error } = await supabase
    .from("announcements")
    .insert([data])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }
  return newAnnouncement as Announcement;
}

// Videos
export async function getVideos() {
  const { data, error } = await supabase
    .from("videos")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching videos:", error);
    return [];
  }
  return data as Video[];
}

export async function createVideo(data: { title: string; youtube_url: string; category?: string }) {
  const { data: newVideo, error } = await supabase
    .from("videos")
    .insert([data])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }
  return newVideo as Video;
}

// PDF Resources
export async function getPdfResources() {
  const { data, error } = await supabase
    .from("pdf_resources")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching pdf resources:", error);
    return [];
  }
  return data as PdfResource[];
}

export async function createPdfResource(data: { title: string; pdf_url: string; category?: string }) {
  const { data: newPdf, error } = await supabase
    .from("pdf_resources")
    .insert([data])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }
  return newPdf as PdfResource;
}

// Storage
export async function uploadPdfToStorage(file: File) {
  const fileExt = file.name.split('.').pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
  const filePath = `public/${fileName}`;

  const { data, error } = await supabase.storage
    .from('pdfs')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    throw new Error(error.message);
  }

  const { data: publicUrlData } = supabase.storage
    .from('pdfs')
    .getPublicUrl(filePath);

  return publicUrlData.publicUrl;
}
