-- Announcements Table
CREATE TABLE IF NOT EXISTS announcements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    summary TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Videos Table
CREATE TABLE IF NOT EXISTS videos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    youtube_url TEXT NOT NULL,
    category TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- PDF Resources Table
CREATE TABLE IF NOT EXISTS pdf_resources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    pdf_url TEXT NOT NULL,
    category TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Main shlokas/categories table
DROP TABLE IF EXISTS shloka_assets CASCADE;
DROP TABLE IF EXISTS shloka_sections CASCADE;
DROP TABLE IF EXISTS shlokas CASCADE;

CREATE TABLE IF NOT EXISTS shlokas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category TEXT NOT NULL,           -- e.g. "Narayaneeyam"
  subcategory TEXT,                  -- e.g. "Dasakams"
  sub_subcategory TEXT,              -- e.g. "Dasakam 1"
  video_title TEXT NOT NULL,
  youtube_url TEXT NOT NULL,
  youtube_id TEXT,                   -- just the video ID, e.g. "dQw4w9WgXcQ"
  pdf_url TEXT,                      -- optional R2 URL
  sort_order INTEGER DEFAULT 0,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE shlokas ENABLE ROW LEVEL SECURITY;
-- Public can read published rows
CREATE POLICY "Public read"  ON shlokas FOR SELECT USING (is_published = true);
-- Allow inserts from anon key (no auth in this project)
CREATE POLICY "Allow inserts" ON shlokas FOR INSERT WITH CHECK (true);
-- Admin can update/delete
CREATE POLICY "Admin write"  ON shlokas FOR ALL USING (true);
