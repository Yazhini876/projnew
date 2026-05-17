"use client";

import { useState } from "react";

export default function ShlokasAdminPage() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [summary, setSummary] = useState("");
  const [metaLabel, setMetaLabel] = useState("");
  const [hasSubShlokas, setHasSubShlokas] = useState(false);
  const [coverImage, setCoverImage] = useState<File | null>(null);

  // Sections
  const [sections, setSections] = useState([{ title: "Main", pdf: null as File | null, youtube: "" }]);
  const [status, setStatus] = useState("");

  const handleAddSection = () => {
    setSections([...sections, { title: `Section ${sections.length + 1}`, pdf: null, youtube: "" }]);
  };

  const updateSection = (index: number, field: string, value: any) => {
    const newSections = [...sections];
    newSections[index] = { ...newSections[index], [field]: value };
    setSections(newSections);
  };

  const uploadFile = async (file: File, folder: string) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    return data.url;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Uploading files and saving...");
    try {
      let coverImageUrl = "";
      if (coverImage) {
        coverImageUrl = await uploadFile(coverImage, "covers");
      }

      // Upload section assets
      const processedSections = await Promise.all(
        sections.map(async (sec) => {
          const pdfUrl = sec.pdf ? await uploadFile(sec.pdf, "pdfs") : null;
          return { title: sec.title, pdfUrl, youtubeUrl: sec.youtube };
        })
      );

      const res = await fetch("/api/admin/shlokas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug,
          summary,
          metaLabel,
          hasSubShlokas,
          coverImageUrl,
          sections: processedSections,
        }),
      });

      if (res.ok) {
        setStatus("Shloka added successfully!");
        // Reset form
        setTitle(""); setSlug(""); setSummary(""); setMetaLabel(""); setHasSubShlokas(false); setSections([{ title: "Main", pdf: null, youtube: "" }]);
      } else {
        const errorData = await res.json();
        setStatus(`Error: ${errorData.error}`);
      }
    } catch (err: any) {
      setStatus(`Error: ${err.message}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <h1 className="font-headline-lg text-headline-lg mb-6">Manage Shlokas</h1>
      <div className="bg-surface-container p-6 md:p-8 rounded-xl border border-outline-variant sacred-glow">
        <h2 className="font-headline-md mb-6">Add New Shloka</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="font-label-md block mb-1">Title</label>
              <input required type="text" className="w-full px-4 py-2 rounded bg-surface-container-lowest border border-outline focus:border-secondary outline-none" value={title} onChange={e => setTitle(e.target.value)} />
            </div>
            <div>
              <label className="font-label-md block mb-1">Slug (URL)</label>
              <input required type="text" className="w-full px-4 py-2 rounded bg-surface-container-lowest border border-outline focus:border-secondary outline-none" value={slug} onChange={e => setSlug(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="font-label-md block mb-1">Summary</label>
            <textarea required className="w-full px-4 py-2 rounded bg-surface-container-lowest border border-outline focus:border-secondary outline-none" rows={3} value={summary} onChange={e => setSummary(e.target.value)}></textarea>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="font-label-md block mb-1">Meta Label (e.g., "15 mins", "100 chapters")</label>
              <input type="text" className="w-full px-4 py-2 rounded bg-surface-container-lowest border border-outline focus:border-secondary outline-none" value={metaLabel} onChange={e => setMetaLabel(e.target.value)} />
            </div>
            <div>
              <label className="font-label-md block mb-1">Cover Image</label>
              <input type="file" accept="image/*" className="w-full px-4 py-2 rounded bg-surface-container-lowest border border-outline" onChange={e => setCoverImage(e.target.files?.[0] || null)} />
            </div>
          </div>

          <div className="border-t border-outline-variant pt-6 mt-2">
            <label className="flex items-center gap-2 font-label-md mb-4 cursor-pointer">
              <input type="checkbox" checked={hasSubShlokas} onChange={e => setHasSubShlokas(e.target.checked)} className="w-5 h-5 accent-secondary" />
              Has Sub-shlokas (e.g., Narayaneeyam Dasakams)
            </label>

            <div className="space-y-4">
              <h3 className="font-headline-sm">{hasSubShlokas ? "Sections / Chapters" : "Upload Assets"}</h3>
              {sections.map((sec, index) => (
                <div key={index} className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant">
                  {hasSubShlokas && (
                    <div className="mb-4">
                      <label className="font-label-sm block mb-1 text-on-surface-variant">Section Title (e.g., "Dasakam 1")</label>
                      <input required type="text" className="w-full px-3 py-1.5 rounded border border-outline outline-none" value={sec.title} onChange={e => updateSection(index, "title", e.target.value)} />
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="font-label-sm block mb-1 text-on-surface-variant">PDF Document</label>
                      <input type="file" accept=".pdf" className="w-full text-sm" onChange={e => updateSection(index, "pdf", e.target.files?.[0] || null)} />
                    </div>
                    <div>
                      <label className="font-label-sm block mb-1 text-on-surface-variant">YouTube Video URL</label>
                      <input type="text" className="w-full px-3 py-1.5 rounded border border-outline outline-none text-sm" placeholder="https://www.youtube.com/watch?v=..." value={sec.youtube} onChange={e => updateSection(index, "youtube", e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}
              {hasSubShlokas && (
                <button type="button" onClick={handleAddSection} className="text-secondary font-label-sm flex items-center gap-1 hover:opacity-80">
                  <span className="material-symbols-outlined text-[18px]">add_circle</span> Add Another Section
                </button>
              )}
            </div>
          </div>

          <div className="border-t border-outline-variant pt-6 flex items-center gap-4">
            <button type="submit" className="bg-secondary text-on-secondary py-3 px-8 rounded-full font-label-md hover:opacity-90 shadow-md transition-all">Save Shloka</button>
            {status && <span className="text-sm font-medium">{status}</span>}
          </div>
        </form>
      </div>
    </div>
  );
}
