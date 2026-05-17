import ShlokaCard from "@/components/ShlokaCard";
import { libraryShlokas } from "@/content/shlokas";

const categories = [
  "All",
  "Popular",
  "Guided Learning",
  "Devotional",
  "Coming Soon",
];

export default function LibraryPage() {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center bg-inverse-surface py-section-padding overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Sacred Sanskrit calligraphy background"
            className="w-full h-full object-cover"
            src="/images/library_hero.png"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-gutter text-center">
          <h1 className="font-display-xl text-display-xl text-on-primary mb-stack-sm drop-shadow-lg">
            Shloka Library
          </h1>
          <p className="font-body-lg text-body-lg text-on-primary opacity-90 mb-stack-lg max-w-2xl mx-auto drop-shadow-md">
            Explore guided recitation material, devotional texts, and chapter-wise
            study journeys built for regular practice.
          </p>
          <div className="max-w-xl mx-auto relative">
            <input
              className="w-full bg-surface-container-lowest/90 backdrop-blur-sm border-none rounded-full py-4 px-12 text-on-surface shadow-2xl focus-visible:ring-2 focus-visible:ring-secondary-fixed transition-all placeholder:text-outline"
              placeholder="Search shlokas (coming soon)..."
              type="text"
              readOnly
            />
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">
              search
            </span>
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] text-outline uppercase tracking-wider">
              Preview
            </span>
          </div>
          <p className="mt-4 text-sm text-on-primary/80 max-w-md mx-auto shadow-sm">
            Search and filtering are being built. Browse the catalog below or visit the available detail pages directly.
          </p>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center animate-bounce text-on-primary opacity-80">
          <span className="text-sm font-label-sm uppercase tracking-widest mb-2">Scroll</span>
          <span className="material-symbols-outlined">keyboard_arrow_down</span>
        </div>
      </section>

      <section className="bg-surface-container-low py-stack-md">
        <div className="max-w-container-max mx-auto px-gutter flex flex-wrap gap-stack-sm justify-center">
          {categories.map((category, index) => (
            <span
              key={category}
              className={
                index === 0
                  ? "inline-block px-4 py-1.5 md:px-6 md:py-2 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm shadow-sm"
                  : "inline-block px-4 py-1.5 md:px-6 md:py-2 rounded-full bg-surface-container-highest text-on-surface-variant font-label-sm opacity-70"
              }
            >
              {category}
            </span>
          ))}
        </div>
      </section>

      <section className="py-section-padding bg-background">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-stack-lg">
            {libraryShlokas.map((shloka) => (
              <ShlokaCard key={shloka.title} shloka={shloka} />
            ))}
          </div>

          <div className="mt-stack-lg text-center max-w-2xl mx-auto">
            <p className="font-body-md text-body-md text-on-surface-variant">
              This library is being reorganized into a cleaner public study catalog.
              Available entries already have dedicated pages, and the remaining titles
              are staged for future expansion.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
