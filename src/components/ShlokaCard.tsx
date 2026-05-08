import Link from "next/link";
import type { LibraryShloka } from "@/content/shlokas";

type ShlokaCardProps = {
  shloka: LibraryShloka;
};

function CardContent({ shloka }: ShlokaCardProps) {
  return (
    <>
      <div className="h-48 overflow-hidden relative">
        <img
          alt={shloka.image.alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={shloka.image.src}
        />
        {shloka.badge ? (
          <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-secondary-container px-3 py-1 rounded-full text-[11px] md:text-[12px] font-bold text-on-secondary-container uppercase">
            {shloka.badge}
          </div>
        ) : null}
      </div>
      <div className="p-5 md:p-stack-md">
        <h3 className="font-headline-md text-headline-md text-on-surface mb-2">
          {shloka.title}
        </h3>
        <p className="text-on-surface-variant line-clamp-3 mb-5 md:mb-6 text-sm md:text-base">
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
            <span className="inline-flex items-center gap-2 font-label-sm text-secondary group-hover:text-on-secondary-container transition-colors">
              Learn More{" "}
              <span className="material-symbols-outlined">arrow_forward</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 font-label-sm text-outline">
              <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-[11px] uppercase tracking-wider">
                Coming Soon
              </span>
            </span>
          )}
        </div>
      </div>
    </>
  );
}

export default function ShlokaCard({ shloka }: ShlokaCardProps) {
  if (shloka.href) {
    return (
      <Link
        href={shloka.href}
        className="bg-surface-container-lowest rounded-xl border border-lilac-subtle overflow-hidden sacred-glow group transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary block"
      >
        <CardContent shloka={shloka} />
      </Link>
    );
  }

  return (
    <article className="bg-surface-container-lowest rounded-xl border border-lilac-subtle overflow-hidden sacred-glow">
      <CardContent shloka={shloka} />
    </article>
  );
}
