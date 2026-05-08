import Link from "next/link";
import type { LibraryShloka } from "@/content/shlokas";

type ShlokaCardProps = {
  shloka: LibraryShloka;
};

export default function ShlokaCard({ shloka }: ShlokaCardProps) {
  return (
    <article className="bg-surface-container-lowest rounded-xl border border-lilac-subtle overflow-hidden sacred-glow group transition-transform hover:-translate-y-2">
      <div className="h-48 overflow-hidden relative">
        <img
          alt={shloka.image.alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          src={shloka.image.src}
        />
        {shloka.badge ? (
          <div className="absolute top-4 right-4 bg-secondary-container px-3 py-1 rounded-full text-[12px] font-bold text-on-secondary-container uppercase">
            {shloka.badge}
          </div>
        ) : null}
      </div>
      <div className="p-stack-md">
        <h3 className="font-headline-md text-headline-md text-on-surface mb-2">
          {shloka.title}
        </h3>
        <p className="text-on-surface-variant line-clamp-3 mb-6">
          {shloka.summary}
        </p>
        <div className="flex items-center justify-between border-t border-lilac-subtle pt-4">
          <span className="flex items-center gap-1 text-label-sm text-outline">
            <span className="material-symbols-outlined text-[18px]">
              {shloka.metaIcon}
            </span>
            {shloka.metaLabel}
          </span>
          {shloka.href ? (
            <Link
              className="inline-flex items-center gap-2 font-label-sm text-secondary hover:text-on-secondary-container transition-colors"
              href={shloka.href}
            >
              Learn More{" "}
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          ) : (
            <span className="inline-flex items-center gap-2 font-label-sm text-outline">
              Coming Soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
