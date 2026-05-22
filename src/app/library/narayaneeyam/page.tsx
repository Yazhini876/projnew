import Link from "next/link";
import { supabase } from "@/lib/supabase";

export const revalidate = 0;

export default async function NarayaneeyamPage() {
  const { data: dasakams, error } = await supabase
    .from('shlokas')
    .select('*')
    .eq('category', 'Narayaneeyam')
    .eq('subcategory', 'Dasakams')
    .order('sort_order');

  const previewDasakams = dasakams?.slice(0, 6) || [];
  const featuredDasakam = dasakams?.find((d: any) => d.sort_order === 38) || dasakams?.[0];

  return (
    <>
      <section className="hero-pattern py-section-padding text-on-primary">
        <div className="max-w-container-max mx-auto px-gutter flex flex-col md:flex-row items-center gap-stack-lg">
          <div className="md:w-3/5 space-y-stack-sm">
            <div className="inline-block px-4 py-1 rounded-full border border-secondary-fixed text-secondary-fixed font-label-sm mb-4">
              Sacred Sanskrit Epic
            </div>
            <h1 className="font-display-xl text-display-xl mb-stack-sm">
              Narayaneeyam
            </h1>
            <p className="font-body-lg text-body-lg text-surface-variant max-w-xl opacity-90">
              A guided journey through all 100 Dasakams, arranged into a cleaner
              study flow with chapter context, video learning, and future PDF support.
            </p>
            <div className="flex gap-4 pt-4 flex-wrap">
              <Link
                href="/library/narayaneeyam/1"
                className="bg-secondary-fixed text-on-secondary-fixed px-8 py-3 rounded-full font-label-sm hover:brightness-110 transition-all"
              >
                Start with Dasakam 1
              </Link>
              <Link
                href="/library/narayaneeyam/all-dasakams"
                className="border border-on-primary text-on-primary px-8 py-3 rounded-full font-label-sm hover:bg-on-primary hover:text-inverse-surface transition-all"
              >
                Browse all Dasakams
              </Link>
            </div>
          </div>
          <div className="md:w-2/5 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-secondary-fixed/30 p-4">
              <img
                alt="Narayaneeyam devotional visual"
                className="w-full h-full object-cover rounded-full shadow-2xl"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIay5NHaCI-B3e4KcmeQehykGG741u7r-9LvzTGX01hErqM30RzZI0cVoi0fAwXelvmHx9ezy48zPtoSO7aEGDrr7fsJUrz54IpyFs3ubBP0kqCo1_6epg-zM6DHxTheeOQcN3k2M0omdVOFwz2L9cImslbCjTACSz5c4oHUtKDglJ-fLGxP0y52P1JKndOK3YnGsdJsoasmJwttva_d_Az5Aj6q69H4zRrGSfg0g0GsUBUYfTOjJ-DEl4Hbu3ipqCBAdXB5Mwuml4"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-padding bg-background">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="flex flex-col md:flex-row justify-between items-end mb-stack-lg gap-4">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-on-background mb-2">
                Preview the first chapters
              </h2>
              <p className="text-on-surface-variant font-body-md">
                The first set is now driven from Supabase.
              </p>
            </div>
            <p className="text-outline font-label-sm">
              {previewDasakams.length} preview cards shown out of {dasakams?.length || 0}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {previewDasakams.map((dasakam: any, index: number) => (
              <article
                key={dasakam.id}
                className="glass-card p-6 rounded-2xl flex flex-col h-full hover:shadow-lg hover:border-secondary-fixed transition-all group border border-outline-variant"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-4xl font-display-xl text-secondary-fixed-dim/40 italic">
                    {String(dasakam.sort_order || index + 1).padStart(2, "0")}
                  </span>
                  <span className="material-symbols-outlined text-secondary">
                    play_circle
                  </span>
                </div>
                <Link href={`/library/narayaneeyam/${dasakam.sort_order || index + 1}`}>
                  <h3 className="font-headline-md text-headline-md mb-2 group-hover:text-secondary transition-colors hover:underline">
                    {dasakam.video_title}
                  </h3>
                </Link>
                <p className="text-on-surface-variant text-body-md mb-6 flex-grow">
                  {dasakam.sub_subcategory || "Narayaneeyam Practice"}
                </p>
                <div className="space-y-3 border-t border-outline-variant pt-4">
                  <Link
                    className="inline-flex items-center gap-3 text-secondary font-label-sm hover:text-on-secondary-container transition-colors"
                    href={`/library/narayaneeyam/${dasakam.sort_order || index + 1}`}
                  >
                    Open chapter
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {featuredDasakam && (
            <div className="mt-stack-lg">
              <div className="lg:col-span-2 glass-card p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-center border border-secondary-fixed/50 bg-secondary-container/10">
                <div className="w-full md:w-1/3">
                  <img
                    alt="Featured Narayaneeyam chapter visual"
                    className="w-full h-48 object-cover rounded-xl shadow-md"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwtWGxJ0k1jdwhQTGihMBuAA55nMSBxl4pr8NoLmYgLW63LcKxUlFEQbOI0ig6wC32bVkRSr0Cv2Z_W7iZu79xShGxRFw0zkvl5rLMDXESBg_hQRP0jbbCe5Em6vxLRnn66vxFxgkz3kVypXwVqLlFbmY65-_10FwzM99wxvdrfItjf1YzOebIzYd2KbQfit9yj-_bfQ8q-aKBTUnjPYByS_c0fLzJPMiabR4yb1ji1WuTxyZax2llAj1otbIu7jT4WsftW_5xdUpm"
                  />
                </div>
                <div className="w-full md:w-2/3">
                  <div className="flex items-center gap-2 text-secondary font-label-sm mb-2">
                    <span className="material-symbols-outlined text-sm">
                      auto_stories
                    </span>
                    Featured Dasakam
                  </div>
                  <h3 className="font-headline-lg text-headline-lg mb-4">
                    {featuredDasakam.sub_subcategory}: {featuredDasakam.video_title}
                  </h3>
                  <p className="text-on-surface-variant font-body-md mb-6">
                    Join us in the recitation of this divine chapter.
                  </p>
                  <Link
                    href={`/library/narayaneeyam/${featuredDasakam.sort_order || 1}`}
                    className="bg-secondary-fixed text-on-secondary-fixed px-6 py-2 rounded-full font-label-sm hover:brightness-110 transition-all inline-block"
                  >
                    Explore featured chapter
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
