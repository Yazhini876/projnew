-- Announcements Table
CREATE TABLE announcements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    summary TEXT,
    event_date TIMESTAMP WITH TIME ZONE,
    type TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Shlokas Table
CREATE TABLE shlokas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    summary TEXT,
    cover_image_url TEXT,
    meta_label TEXT,
    has_sub_shlokas BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Shloka Sections (for sub-shlokas like Dasakams)
CREATE TABLE shloka_sections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    shloka_id UUID REFERENCES shlokas(id) ON DELETE CASCADE,
    title TEXT NOT NULL, -- E.g. "Dasakam 1", "Main"
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Shloka Assets (PDF, Audio, Images per section)
CREATE TABLE shloka_assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    section_id UUID REFERENCES shloka_sections(id) ON DELETE CASCADE,
    asset_type TEXT NOT NULL, -- 'pdf', 'audio', 'image'
    file_url TEXT NOT NULL,
    title TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Example Insert:
-- INSERT INTO announcements (title, summary, type, event_date) VALUES ('New Batch: Vishnu Sahasranamam', 'Starts on 15 June', 'batch', '2024-06-15T19:00:00Z');
