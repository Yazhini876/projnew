import Link from "next/link";
import { notFound } from "next/navigation";
import { getDasakam, totalDasakamCount } from "@/content/narayaneeyam";

type DasakamDetailPageProps = {
  params: Promise<{
    dasakamId: string;
  }>;
};

export function generateStaticParams() {
  return Array.from({ length: totalDasakamCount }, (_, index) => ({
    dasakamId: String(index + 1),
  }));
}

export default async function DasakamDetailPage({
  params,
}: DasakamDetailPageProps) {
  const { dasakamId } = await params;
  const dasakamNumber = Number(dasakamId);

  if (!Number.isInteger(dasakamNumber)) {
    notFound();
  }

  const dasakam = getDasakam(dasakamNumber);

  if (!dasakam) {
    notFound();
  }

  const previousDasakam = dasakam.number > 1 ? getDasakam(dasakam.number - 1) : null;
  const nextDasakam =
    dasakam.number < totalDasakamCount ? getDasakam(dasakam.number + 1) : null;

  return (
    <main className="max-w-container-max mx-auto px-gutter py-24">
      <section className="mb-stack-lg text-center">
        <div className="inline-block px-4 py-1 mb-4 rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm">
          Narayaneeyam Series
        </div>
        <h1 className="font-display-xl text-display-xl mb-4 text-on-surface">
          Dasakam {dasakam.number}: {dasakam.title}
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          {dasakam.summary}
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-stack-md">
        <div className="lg:col-span-7 space-y-stack-md">
          <div className="aspect-video w-full rounded-xl overflow-hidden lilac-shadow border border-outline-variant bg-surface-container-highest">
            <div className="w-full h-full relative group">
              <img
                alt={`Dasakam ${dasakam.number} study visual`}
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUxhLaeDIqTOIER_fzhFXZM1ftDLwVQP3OcPBtiQoAunzk1XvCqx9RBLuCJzDyk5I6RZvrPo-baG44G-nDvk0TjivJc2E6sCiWqR4Sc4RBScYs_hDXan3mtXp-bCMS5EDnzlYQR5J6xjwzKixOCG-V8FlPmmsveOukHMOaKfJ8cGAjVWSj90qkC-sTvmj1RTWFT4I2VS4C_j4VZbX_ZIfujXnT6cXlUT-fX8XXlQLQa48yn-6TxtYx9lzncXsWRAfkgfzsfASa44rr"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/35 transition-colors">
                <div className="w-20 h-20 rounded-full bg-secondary-fixed/90 flex items-center justify-center text-on-secondary-fixed shadow-xl">
                  <span
                    className="material-symbols-outlined text-5xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    play_arrow
                  </span>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white font-label-sm">
                <span className="bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                  {dasakam.videoLabel}
                </span>
                <span className="bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                  {dasakam.duration}
                </span>
              </div>
            </div>
          </div>

          <div className="p-stack-md rounded-xl border border-outline-variant bg-surface-container-lowest lilac-shadow">
            <h2 className="font-headline-md text-headline-md mb-4 text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">menu_book</span>
              About this Dasakam
            </h2>
            <div className="space-y-4 text-on-surface-variant font-body-md leading-relaxed">
              <p>{dasakam.detail}</p>
              <ul className="list-none space-y-3 pt-2">
                {dasakam.focusPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-secondary-container mt-1"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      stars
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-stack-md">
          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest lilac-shadow overflow-hidden flex flex-col min-h-[420px]">
            <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-high">
              <div className="flex items-center gap-2 font-label-sm">
                <span className="material-symbols-outlined text-error">picture_as_pdf</span>
                <span>{dasakam.pdfName}</span>
              </div>
              <span className="text-sm text-on-surface-variant">Coming soon</span>
            </div>
            <div className="flex-grow bg-tertiary-fixed p-stack-md overflow-y-auto">
              <div className="bg-white p-8 lilac-shadow min-h-full font-serif text-center space-y-6">
                <div className="text-secondary text-lg">
                  {dasakam.verseHeading}
                </div>
                <div className="text-xl leading-loose font-semibold">
                  Study text and transliteration will be attached here after the PDF workflow
                  is wired to R2.
                </div>
                <hr className="w-1/4 mx-auto border-outline-variant" />
                <div className="text-on-surface-variant italic font-body-md">
                  {dasakam.translationExcerpt}
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-outline-variant bg-surface-container-low">
              <button className="w-full bg-secondary text-on-secondary py-3 rounded-full flex items-center justify-center gap-2 font-label-sm uppercase tracking-widest opacity-70 cursor-not-allowed">
                <span className="material-symbols-outlined">download</span>
                PDF upload pending
              </button>
            </div>
          </div>

          <div className="p-stack-md rounded-xl border border-outline-variant bg-primary-container/30">
            <h3 className="font-headline-md text-headline-md mb-4 text-on-surface">
              Additional Tools
            </h3>
            <div className="grid grid-cols-1 gap-3">
              <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                  <span className="material-symbols-outlined">translate</span>
                </span>
                <div>
                  <div className="font-bold">Word-by-word meaning</div>
                  <div className="text-sm opacity-70">Planned enhancement for deeper study</div>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                  <span className="material-symbols-outlined">music_note</span>
                </span>
                <div>
                  <div className="font-bold">Audio practice track</div>
                  <div className="text-sm opacity-70">Reserved for a future download flow</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-stack-lg flex flex-col md:flex-row justify-between items-center gap-4 pt-stack-md border-t border-outline-variant">
        {previousDasakam ? (
          <Link
            className="w-full md:w-auto px-8 py-3 rounded-full border border-secondary text-secondary flex items-center justify-center gap-3 font-label-sm uppercase hover:bg-secondary/5 transition-colors group"
            href={`/library/narayaneeyam/${previousDasakam.number}`}
          >
            <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">
              arrow_back
            </span>
            Previous: Dasakam {previousDasakam.number}
          </Link>
        ) : (
          <div className="w-full md:w-auto px-8 py-3 rounded-full border border-outline-variant text-outline text-center font-label-sm uppercase">
            Start of series
          </div>
        )}

        <div className="hidden md:block text-on-surface-variant font-label-sm">
          Page {dasakam.number} of {totalDasakamCount}
        </div>

        {nextDasakam ? (
          <Link
            className="w-full md:w-auto px-8 py-3 rounded-full bg-secondary text-on-secondary flex items-center justify-center gap-3 font-label-sm uppercase hover:brightness-110 transition-all group"
            href={`/library/narayaneeyam/${nextDasakam.number}`}
          >
            Next: Dasakam {nextDasakam.number}
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </Link>
        ) : (
          <div className="w-full md:w-auto px-8 py-3 rounded-full bg-secondary-container text-on-secondary-container text-center font-label-sm uppercase">
            End of series
          </div>
        )}
      </section>
    </main>
  );
}
