import Link from "next/link";
import { narayaneeyamDasakams } from "@/content/narayaneeyam";

const visibleDasakams = narayaneeyamDasakams.slice(0, 20);

export default function AllDasakamsPage() {
  return (
    <main className="pt-24 pb-section-padding">
      <section className="max-w-container-max mx-auto px-gutter mb-stack-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-stack-md items-center">
          <div className="md:col-span-7">
            <span className="inline-block bg-primary-container text-on-primary-container px-4 py-1 rounded-full font-label-sm mb-4">
              Sacred Study Hub
            </span>
            <h1 className="font-display-xl text-display-xl text-inverse-surface mb-6">
              Narayaneeyam Learning Journey
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              This index now comes from one shared Narayaneeyam dataset, so chapter titles,
              summaries, and links stay consistent across the site.
            </p>
          </div>
          <div className="md:col-span-5 relative">
            <div className="asymmetric-border bg-secondary-container w-full h-80 overflow-hidden relative sacred-glow">
              <img
                alt="Temple study atmosphere"
                className="w-full h-full object-cover mix-blend-overlay opacity-60"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfpNX2-VCRVjJE8AY7-XTZXeklF75YlHv1_VEAyD8yCSt5vcXgvQtFzMmHTvbxHjupZxK0BWAyWkX7zB_R36QCnyePcxpvYyQwxGpSxsY-neZ5WLAQ50JhVzh4TX6xXh_PhZwDBVlLCYv9YqNEcoDCNytMK4OBhS0QZWnRNpI5Qmf1xQB_aFqJJqPSlB8i06VRNpf8dGI4Jvi1q6z9tMZtI910sqm9-utzAajTtx0dzUkdIpUeTDAWRGrJOCzl_41B6wDRI5eBc07n"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-inverse-surface text-6xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  auto_stories
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-container-max mx-auto px-gutter mb-stack-lg">
        <div className="bg-surface-container-low p-6 rounded-xl flex flex-col md:flex-row gap-4 justify-between items-center border border-outline-variant/30">
          <div className="relative w-full md:w-96">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">
              search
            </span>
            <input
              className="w-full pl-12 pr-4 py-3 bg-surface rounded-full border-outline-variant focus:border-secondary-container focus:ring-secondary-container font-body-md text-on-surface"
              placeholder="Search UI preview for future filtering..."
              type="text"
            />
          </div>
          <div className="flex gap-stack-sm overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
            <button className="whitespace-nowrap px-6 py-2 rounded-full bg-inverse-surface text-on-primary font-label-sm">
              All Dasakams
            </button>
            <button className="whitespace-nowrap px-6 py-2 rounded-full border border-outline-variant hover:bg-surface-variant transition-colors font-label-sm">
              Early chapters
            </button>
            <button className="whitespace-nowrap px-6 py-2 rounded-full border border-outline-variant hover:bg-surface-variant transition-colors font-label-sm">
              Devotion themes
            </button>
            <button className="whitespace-nowrap px-6 py-2 rounded-full border border-outline-variant hover:bg-surface-variant transition-colors font-label-sm">
              Krishna leela
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-container-max mx-auto px-gutter">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {visibleDasakams.map((dasakam) => (
            <article
              key={dasakam.number}
              className="group bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/20 sacred-glow hover:border-secondary-container hover:translate-y-[-4px] transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-4 group-hover:bg-secondary-container transition-colors duration-300">
                <span className="font-headline-md text-primary">{dasakam.number}</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-inverse-surface mb-2 leading-tight">
                {dasakam.title}
              </h3>
              <p className="font-body-md text-on-surface-variant opacity-70 mb-6 flex-grow">
                {dasakam.summary}
              </p>
              <Link
                href={`/library/narayaneeyam/${dasakam.number}`}
                className="w-full py-2 rounded-full border border-secondary text-secondary font-label-sm group-hover:bg-secondary-container group-hover:text-on-secondary-container transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Open chapter</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </article>
          ))}

          <div className="col-span-full py-stack-lg text-center">
            <p className="font-body-md text-outline italic mb-stack-md">
              Displaying {visibleDasakams.length} of {narayaneeyamDasakams.length} chapters
            </p>
            <Link
              className="inline-flex bg-surface-container-highest text-primary font-label-sm px-12 py-4 rounded-full border border-outline-variant hover:bg-primary-container transition-all"
              href="/join"
            >
              Join the Narayaneeyam class
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
