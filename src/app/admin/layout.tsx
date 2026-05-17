import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { requireAdmin } from "@/lib/requireAdmin";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();




  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row pt-20">
      <aside className="w-full md:w-64 bg-surface-container-low border-r border-outline-variant p-6 flex flex-col gap-4 hidden md:flex">
        <h2 className="font-headline-md text-secondary-fixed">Admin Panel</h2>
        <nav className="flex flex-col gap-2 mt-4">
          <Link href="/admin/announcements" className="px-4 py-2 rounded hover:bg-surface-container-high transition-colors">
            Announcements
          </Link>
          <Link href="/admin/shlokas" className="px-4 py-2 rounded hover:bg-surface-container-high transition-colors">
            Shlokas
          </Link>
          <Link href="/" className="px-4 py-2 rounded hover:bg-surface-container-high transition-colors mt-auto">
            Back to Site
          </Link>
        </nav>
      </aside>
      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
