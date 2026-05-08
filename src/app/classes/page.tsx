import Link from "next/link";
import ClassCard from "@/components/ClassCard";
import { classBatches } from "@/content/classes";

export default function ClassesPage() {
  return (
    <main className="min-h-screen">
      <section className="hero-pattern py-section-padding text-on-primary">
        <div className="max-w-container-max mx-auto px-gutter text-center">
          <div className="inline-block px-4 py-1 rounded-full border border-secondary-fixed text-secondary-fixed font-label-sm mb-4">
            Current Batches
          </div>
          <h1 className="font-display-xl text-display-xl mb-stack-sm">
            Classes
          </h1>
          <p className="font-body-lg text-body-lg text-surface-variant max-w-2xl mx-auto opacity-90">
            See what is being taught right now, when each batch meets, and what
            kind of chanting support each class offers.
          </p>
        </div>
      </section>

      <section className="py-section-padding bg-background">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="grid gap-6">
            {classBatches.map((classBatch) => (
              <ClassCard key={classBatch.slug} classBatch={classBatch} />
            ))}
          </div>

          <div className="mt-stack-lg text-center">
            <Link
              className="inline-flex items-center justify-center gap-2 bg-secondary-fixed text-on-secondary-fixed px-10 py-4 rounded-full font-label-sm hover:brightness-110 transition-all"
              href="/join"
            >
              Join a Class
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
