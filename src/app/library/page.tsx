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
      <section className="relative bg-inverse-surface py-section-padding overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            alt="Sacred Sanskrit calligraphy background"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1wgIs5qLdJcFthb0ylEESZC0RQiYn5BtzR70p7jo_Yw1ei3FR1DJtQbcbI6Y_9AjwV6_9s5H82DExRf46y0Xx76IUiMaWEcW4qWF4t5ooI-LNjgxqdx2wDye5zGU4a4Kn0tQkxX2dIWfyqbbOBN0CSgnm5sMVDVsKoXd2owJPQEYRzBkqw20q_Y_YZi5DnAmPDgyl_mFiw7C7QsT5IUltoX1Dwt01BaKEs_YUiAZy7UaXNwmWYD0dSPdai_gW3KAk1JHpG1dYmxQg"
          />
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-gutter text-center">
          <h1 className="font-display-xl text-display-xl text-on-primary mb-stack-sm">
            Shloka Library
          </h1>
          <p className="font-body-lg text-body-lg text-on-primary opacity-80 mb-stack-lg max-w-2xl mx-auto">
            Explore guided recitation material, devotional texts, and chapter-wise
            study journeys built for regular practice.
          </p>
          <div className="max-w-xl mx-auto relative">
            <input
              className="w-full bg-surface-container-lowest border-none rounded-full py-4 px-12 text-on-surface shadow-xl focus-visible:ring-2 focus-visible:ring-secondary-fixed transition-all placeholder:text-outline"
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
          <p className="mt-4 text-sm text-on-primary/60 max-w-md mx-auto">
            Search and filtering are being built. Browse the catalog below or visit the available detail pages directly.
          </p>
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
