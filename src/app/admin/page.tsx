import { addAnnouncementAction, addVideoAction, addPdfAction, addShlokaAction } from "./actions";

export default function AdminPage() {
  return (
    <div className="max-w-4xl mx-auto p-8 space-y-12">
      <h1 className="text-3xl font-bold mb-8 text-on-background">Admin Dashboard</h1>

      {/* Announcements Form */}
      <section className="bg-surface-container-low p-6 rounded-xl border border-outline-variant">
        <h2 className="text-2xl font-semibold mb-4 text-on-surface">Add Announcement</h2>
        <form action={addAnnouncementAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input type="text" name="title" required className="w-full p-2 rounded bg-background border border-outline" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Summary</label>
            <textarea name="summary" required rows={3} className="w-full p-2 rounded bg-background border border-outline"></textarea>
          </div>
          <button type="submit" className="bg-primary text-on-primary px-4 py-2 rounded font-medium hover:brightness-110">
            Submit Announcement
          </button>
        </form>
      </section>

      {/* Videos Form */}
      <section className="bg-surface-container-low p-6 rounded-xl border border-outline-variant">
        <h2 className="text-2xl font-semibold mb-4 text-on-surface">Add YouTube Video</h2>
        <form action={addVideoAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input type="text" name="title" required className="w-full p-2 rounded bg-background border border-outline" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">YouTube URL</label>
            <input type="url" name="youtube_url" required placeholder="https://www.youtube.com/watch?v=..." className="w-full p-2 rounded bg-background border border-outline" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category (Optional)</label>
            <input type="text" name="category" className="w-full p-2 rounded bg-background border border-outline" />
          </div>
          <button type="submit" className="bg-primary text-on-primary px-4 py-2 rounded font-medium hover:brightness-110">
            Submit Video
          </button>
        </form>
      </section>

      {/* PDF Form */}
      <section className="bg-surface-container-low p-6 rounded-xl border border-outline-variant">
        <h2 className="text-2xl font-semibold mb-4 text-on-surface">Upload PDF Resource</h2>
        <form action={addPdfAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input type="text" name="title" required className="w-full p-2 rounded bg-background border border-outline" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">PDF File</label>
            <input type="file" name="file" accept="application/pdf" required className="w-full p-2 rounded bg-background border border-outline" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category (Optional)</label>
            <input type="text" name="category" className="w-full p-2 rounded bg-background border border-outline" />
          </div>
          <button type="submit" className="bg-primary text-on-primary px-4 py-2 rounded font-medium hover:brightness-110">
            Upload PDF
          </button>
        </form>
      </section>

      {/* Shlokas / Videos Form */}
      <section className="bg-surface-container-low p-6 rounded-xl border border-outline-variant">
        <h2 className="text-2xl font-semibold mb-4 text-on-surface">Add Shloka / Video to Library</h2>
        <form action={addShlokaAction} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <input type="text" name="category" required placeholder="e.g. Narayaneeyam" className="w-full p-2 rounded bg-background border border-outline" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Subcategory (Optional)</label>
              <input type="text" name="subcategory" placeholder="e.g. Dasakams" className="w-full p-2 rounded bg-background border border-outline" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Sub-subcategory (Optional)</label>
              <input type="text" name="sub_subcategory" placeholder="e.g. Dasakam 1" className="w-full p-2 rounded bg-background border border-outline" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Video Title</label>
            <input type="text" name="video_title" required className="w-full p-2 rounded bg-background border border-outline" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">YouTube URL</label>
            <input type="url" name="youtube_url" required placeholder="https://www.youtube.com/watch?v=..." className="w-full p-2 rounded bg-background border border-outline" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">PDF URL (Optional)</label>
            <input type="url" name="pdf_url" placeholder="https://..." className="w-full p-2 rounded bg-background border border-outline" />
          </div>
          <button type="submit" className="bg-primary text-on-primary px-4 py-2 rounded font-medium hover:brightness-110">
            Submit Shloka Video
          </button>
        </form>
      </section>
    </div>
  );
}
