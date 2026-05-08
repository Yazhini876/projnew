import Link from "next/link";
import Image from "next/image";

export default function Page() {
  return (
    <>
      {/*  Shloka Detail Hero  */}
      
<main className="max-w-container-max mx-auto px-gutter py-stack-lg">
{/*  Hero Title Section  */}
<section className="mb-stack-lg text-center">
<div className="inline-block px-4 py-1 mb-4 rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm">NARAYANEEYAM SERIES</div>
<h1 className="font-display-xl text-display-xl mb-4 text-on-surface">Dasakam 1: The Glory of God</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">An introductory dasakam that establishes the supreme form of Lord Guruvayurappan as the ultimate Brahman, described with profound devotion by Meppathur Narayana Bhattathiri.</p>
</section>
{/*  Learning Content Grid  */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-stack-md">
{/*  Video and Description (Left Column)  */}
<div className="lg:col-span-7 space-y-stack-md">
{/*  Video Player Container  */}
<div className="aspect-video w-full rounded-xl overflow-hidden lilac-shadow border border-outline-variant bg-surface-container-highest">
<div className="w-full h-full relative group">
<img className="w-full h-full object-cover" data-alt="A serene cinematic shot of a traditional Indian temple sanctum illuminated by warm oil lamps. The atmosphere is filled with golden light and soft shadows, creating a sense of ancient spiritual reverence. The visual style is professional, high-definition, and evokes a feeling of calm devotional practice, perfectly aligned with a sacred learning environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUxhLaeDIqTOIER_fzhFXZM1ftDLwVQP3OcPBtiQoAunzk1XvCqx9RBLuCJzDyk5I6RZvrPo-baG44G-nDvk0TjivJc2E6sCiWqR4Sc4RBScYs_hDXan3mtXp-bCMS5EDnzlYQR5J6xjwzKixOCG-V8FlPmmsveOukHMOaKfJ8cGAjVWSj90qkC-sTvmj1RTWFT4I2VS4C_j4VZbX_ZIfujXnT6cXlUT-fX8XXlQLQa48yn-6TxtYx9lzncXsWRAfkgfzsfASa44rr"/>
<div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors cursor-pointer">
<div className="w-20 h-20 rounded-full bg-secondary-fixed/90 flex items-center justify-center text-on-secondary-fixed shadow-xl transform group-hover:scale-110 transition-transform">
<span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "\'FILL\' 1" }}>play_arrow</span>
</div>
</div>
<div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white font-label-sm">
<span className="bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">Practice Chanting: Dasakam 1</span>
<span className="bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">12:45</span>
</div>
</div>
</div>
{/*  Description Block  */}
<div className="p-stack-md rounded-xl border border-outline-variant bg-surface-container-lowest lilac-shadow">
<h2 className="font-headline-md text-headline-md mb-4 text-on-surface flex items-center gap-2">
<span className="material-symbols-outlined text-secondary">menu_book</span>
            About this Dasakam
          </h2>
<div className="space-y-4 text-on-surface-variant font-body-md leading-relaxed">
<p>This inaugural Dasakam consisting of ten verses serves as a powerful invocation. Bhattathiri begins by describing the luminous form of the Lord as perceived by great yogis, identifying Him as the core essence of the Vedas and the embodiment of Pure Consciousness.</p>
<p>The verses emphasize that while the Lord appears in a physical form at Guruvayur, He is actually the limitless, attributeless Brahman who has assumed this beautiful form out of immense compassion for his devotees.</p>
<ul className="list-none space-y-3 pt-2">
<li className="flex items-start gap-3">
<span className="material-symbols-outlined text-secondary-container mt-1" style={{ fontVariationSettings: "\'FILL\' 1" }}>stars</span>
<span>Focus on the Nirguna and Saguna aspects of the Divine.</span>
</li>
<li className="flex items-start gap-3">
<span className="material-symbols-outlined text-secondary-container mt-1" style={{ fontVariationSettings: "\'FILL\' 1" }}>stars</span>
<span>The significance of 'Bhakti' over intellectual knowledge.</span>
</li>
</ul>
</div>
</div>
</div>
{/*  Resources (Right Column)  */}
<div className="lg:col-span-5 space-y-stack-md">
{/*  PDF Viewer Mockup  */}
<div className="rounded-xl border border-outline-variant bg-surface-container-lowest lilac-shadow overflow-hidden flex flex-col h-[600px]">
<div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-high">
<div className="flex items-center gap-2 font-label-sm">
<span className="material-symbols-outlined text-error">picture_as_pdf</span>
<span>Dasakam_1_Lyrics.pdf</span>
</div>
<div className="flex gap-2">
<button className="p-1 hover:bg-outline-variant rounded transition-colors"><span className="material-symbols-outlined">zoom_in</span></button>
<button className="p-1 hover:bg-outline-variant rounded transition-colors"><span className="material-symbols-outlined">zoom_out</span></button>
</div>
</div>
<div className="flex-grow bg-tertiary-fixed p-stack-md overflow-y-auto">
{/*  Verse Card in PDF  */}
<div className="bg-white p-8 lilac-shadow mb-8 min-h-full font-serif text-center space-y-6">
<div className="text-secondary text-lg">॥ नारायणनीयम् - प्रथमदशकम् ॥</div>
<div className="text-xl leading-loose font-semibold">
                सान्द्रानन्दावबोधात्मकमनुपमितं कालदेशावधिभ्यां<br/>
                निर्मुक्तं नित्यमुक्तं निगमशतसहस्रेण निर्भास्यमानम् ।<br/>
                अस्पष्टं दृष्टमात्रे पुनरुरुपुरुषार्थात्मकं ब्रह्मतत्त्वं<br/>
                तत्तावद्भाति साक्षाद्गुरुपवनपुरे हन्त भाग्यं जनानाम् ॥ १ ॥
              </div>
<hr className="w-1/4 mx-auto border-outline-variant"/>
<div className="text-on-surface-variant italic font-body-md">
                "That Brahman which is of the nature of concentrated bliss and knowledge, which is peerless, which is beyond the limitations of time and space, which is ever free and which is revealed by hundreds and thousands of Upanishadic texts..."
              </div>
</div>
</div>
<div className="p-6 border-t border-outline-variant bg-surface-container-low">
<button className="w-full bg-secondary text-on-secondary py-3 rounded-full flex items-center justify-center gap-2 font-label-sm uppercase tracking-widest hover:brightness-110 transition-all active:scale-95 shadow-md">
<span className="material-symbols-outlined">download</span>
              Download PDF Version
            </button>
</div>
</div>
{/*  Quick Resources Card  */}
<div className="p-stack-md rounded-xl border border-outline-variant bg-primary-container/30">
<h3 className="font-headline-md text-headline-md mb-4 text-on-surface">Additional Tools</h3>
<div className="grid grid-cols-1 gap-3">
<a className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant hover:border-secondary transition-colors flex items-center gap-4" href="#">
<span className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
<span className="material-symbols-outlined">translate</span>
</span>
<div>
<div className="font-bold">Word-by-Word Meaning</div>
<div className="text-sm opacity-70">Deep dive into Sanskrit grammar</div>
</div>
</a>
<a className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant hover:border-secondary transition-colors flex items-center gap-4" href="#">
<span className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
<span className="material-symbols-outlined">music_note</span>
</span>
<div>
<div className="font-bold">Audio only (MP3)</div>
<div className="text-sm opacity-70">For offline meditation practice</div>
</div>
</a>
</div>
</div>
</div>
</div>
{/*  Navigation Buttons  */}
<section className="mt-stack-lg flex flex-col md:flex-row justify-between items-center gap-4 pt-stack-md border-t border-outline-variant">
<button className="w-full md:w-auto px-8 py-3 rounded-full border border-secondary text-secondary flex items-center justify-center gap-3 font-label-sm uppercase hover:bg-secondary/5 transition-colors group">
<span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
        Previous: Introduction
      </button>
<div className="hidden md:block text-on-surface-variant font-label-sm">Page 1 of 100</div>
<button className="w-full md:w-auto px-8 py-3 rounded-full bg-secondary text-on-secondary flex items-center justify-center gap-3 font-label-sm uppercase hover:brightness-110 transition-all group">
        Next: Dasakam 2
        <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
</section>
</main>

    </>
  );
}