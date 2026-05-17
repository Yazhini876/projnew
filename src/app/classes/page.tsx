import Link from "next/link";
import ClassCard from "@/components/ClassCard";
import { classBatches } from "@/content/classes";

export default function ClassesPage() {
  return (
    <main className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center bg-inverse-surface py-section-padding overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Classes Hero"
            className="w-full h-full object-cover"
            src="/images/class_hero.png"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-gutter text-center">
          <div className="inline-block px-4 py-1 rounded-full border border-secondary-fixed text-secondary-fixed font-label-sm mb-4">
            Current Batches
          </div>
          <h1 className="font-display-xl text-display-xl text-on-primary mb-stack-sm drop-shadow-lg">
            Classes
          </h1>
          <p className="font-body-lg text-body-lg text-on-primary max-w-2xl mx-auto opacity-90 drop-shadow-md">
            See what is being taught right now, when each batch meets, and what
            kind of chanting support each class offers.
          </p>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center animate-bounce text-on-primary opacity-80">
          <span className="text-sm font-label-sm uppercase tracking-widest mb-2">Scroll</span>
          <span className="material-symbols-outlined">keyboard_arrow_down</span>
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
