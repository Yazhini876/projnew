"use client";

import { useState } from "react";

export default function AnnouncementsAdminPage() {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("event");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Submitting...");
    
    const res = await fetch("/api/admin/announcements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, summary, event_date: date, type })
    });

    if (res.ok) {
      setStatus("Announcement added successfully!");
      setTitle("");
      setSummary("");
      setDate("");
    } else {
      setStatus("Failed to add announcement.");
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="font-headline-lg text-headline-lg mb-6">Manage Announcements</h1>
      <div className="bg-surface-container p-6 rounded-xl border border-outline-variant sacred-glow">
        <h2 className="font-headline-md mb-4">Add New Announcement</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="font-label-md block mb-1">Title</label>
            <input required type="text" className="w-full px-4 py-2 rounded bg-surface-container-lowest border border-outline focus:border-secondary outline-none" value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div>
            <label className="font-label-md block mb-1">Summary</label>
            <textarea required className="w-full px-4 py-2 rounded bg-surface-container-lowest border border-outline focus:border-secondary outline-none" rows={3} value={summary} onChange={e => setSummary(e.target.value)}></textarea>
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="font-label-md block mb-1">Date</label>
              <input type="datetime-local" className="w-full px-4 py-2 rounded bg-surface-container-lowest border border-outline focus:border-secondary outline-none" value={date} onChange={e => setDate(e.target.value)} />
            </div>
            <div className="flex-1">
              <label className="font-label-md block mb-1">Type</label>
              <select className="w-full px-4 py-2 rounded bg-surface-container-lowest border border-outline focus:border-secondary outline-none" value={type} onChange={e => setType(e.target.value)}>
                <option value="event">Event</option>
                <option value="batch">New Batch</option>
                <option value="update">Update</option>
              </select>
            </div>
          </div>
          <button type="submit" className="bg-secondary text-on-secondary py-2 px-6 rounded font-label-md w-fit mt-2 hover:opacity-90">Add Announcement</button>
          {status && <p className="text-sm mt-2">{status}</p>}
        </form>
      </div>
    </div>
  );
}
