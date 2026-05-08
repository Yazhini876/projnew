import Link from "next/link";
import Image from "next/image";

export default function Page() {
  return (
    <>
      {/*  Hero Section  */}
      
<main className="pt-24 pb-section-padding">
{/*  Hero Introduction  */}
<section className="max-w-container-max mx-auto px-gutter mb-stack-lg">
<div className="grid grid-cols-1 md:grid-cols-12 gap-stack-md items-center">
<div className="md:col-span-7">
<span className="inline-block bg-primary-container text-on-primary-container px-4 py-1 rounded-full font-label-sm mb-4">SACRED STUDY HUB</span>
<h1 className="font-display-xl text-display-xl text-inverse-surface mb-6">Narayaneeyam Learning Journey</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Embark on a spiritual odyssey through the 100 Dasakams of Narayaneeyam. Melodious verses composed by Melpathur Narayana Bhattathiri, encapsulating the essence of Srimad Bhagavatam. Explore each chapter with devotion and clarity.
          </p>
</div>
<div className="md:col-span-5 relative">
<div className="asymmetric-border bg-secondary-container w-full h-80 overflow-hidden relative sacred-glow">
<img alt="Ancient temple aesthetics" className="w-full h-full object-cover mix-blend-overlay opacity-60" data-alt="A serene and atmospheric image of a traditional South Indian temple interior at dawn. Soft golden sunlight filters through stone pillars, illuminating a peaceful area where ancient manuscripts are resting on a wooden stand. The aesthetic is minimalist and hallowed, featuring a palette of soft creams, lavender shadows, and warm gold accents. The atmosphere is deeply spiritual, quiet, and intellectual." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfpNX2-VCRVjJE8AY7-XTZXeklF75YlHv1_VEAyD8yCSt5vcXgvQtFzMmHTvbxHjupZxK0BWAyWkX7zB_R36QCnyePcxpvYyQwxGpSxsY-neZ5WLAQ50JhVzh4TX6xXh_PhZwDBVlLCYv9YqNEcoDCNytMK4OBhS0QZWnRNpI5Qmf1xQB_aFqJJqPSlB8i06VRNpf8dGI4Jvi1q6z9tMZtI910sqm9-utzAajTtx0dzUkdIpUeTDAWRGrJOCzl_41B6wDRI5eBc07n"/>
<div className="absolute inset-0 flex items-center justify-center">
<span className="material-symbols-outlined text-inverse-surface text-6xl" style={{ fontVariationSettings: "\'FILL\' 1" }}>auto_stories</span>
</div>
</div>
</div>
</div>
</section>
{/*  Search and Filter Bar  */}
<section className="max-w-container-max mx-auto px-gutter mb-stack-lg">
<div className="bg-surface-container-low p-6 rounded-xl flex flex-col md:flex-row gap-4 justify-between items-center border border-outline-variant/30">
<div className="relative w-full md:w-96">
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
<input className="w-full pl-12 pr-4 py-3 bg-surface rounded-full border-outline-variant focus:border-secondary-container focus:ring-secondary-container font-body-md text-on-surface" placeholder="Search by Dasakam or Theme..." type="text"/>
</div>
<div className="flex gap-stack-sm overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
<button className="whitespace-nowrap px-6 py-2 rounded-full bg-inverse-surface text-on-primary font-label-sm">All Dasakams</button>
<button className="whitespace-nowrap px-6 py-2 rounded-full border border-outline-variant hover:bg-surface-variant transition-colors font-label-sm">Lord Krishna's Childhood</button>
<button className="whitespace-nowrap px-6 py-2 rounded-full border border-outline-variant hover:bg-surface-variant transition-colors font-label-sm">The Avatars</button>
<button className="whitespace-nowrap px-6 py-2 rounded-full border border-outline-variant hover:bg-surface-variant transition-colors font-label-sm">The Glory of God</button>
</div>
</div>
</section>
{/*  Dasakam Grid  */}
<section className="max-w-container-max mx-auto px-gutter">
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
{/*  Repeating Cards (First 15 for demo purposes with unique indices)  */}
          {Array.from({ length: 20 }, (_, i) => i + 1).map((i) => {
            const titles = [
              "The Divine Form", "The Creation", "The Process of Dissolution", "The Path of Devotion", "The Universal Form",
              "The Incarnation of Kapila", "The Story of Daksha", "The Devotion of Dhruva", "The Story of Prithu", "The Path of Knowledge",
              "The Churning of Ocean", "The Vamana Avatar", "The Bali Episode", "The Amrita Episode", "The Lord's Grace"
            ];
            return (
              <div key={i} className="group bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/20 sacred-glow hover:border-secondary-container hover:translate-y-[-4px] transition-all duration-300 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-4 group-hover:bg-secondary-container transition-colors duration-300">
                  <span className="font-headline-md text-primary">{i}</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-inverse-surface mb-2 leading-tight">Dasakam {i}</h3>
                <p className="font-body-md text-on-surface-variant opacity-70 mb-6 flex-grow">{titles[(i-1) % titles.length]}</p>
                <Link href={`/library/narayaneeyam/${i}`} className="w-full py-2 rounded-full border border-secondary text-secondary font-label-sm group-hover:bg-secondary-container group-hover:text-on-secondary-container transition-all duration-300 flex items-center justify-center gap-2">
                  <span>LEARN</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            );
          })}
{/*  Placeholder for the rest of the 100 cards  */}
<div className="col-span-full py-stack-lg text-center">
<p className="font-body-md text-outline italic mb-stack-md">Displaying 20 of 100 chapters</p>
<button className="bg-surface-container-highest text-primary font-label-sm px-12 py-4 rounded-full border border-outline-variant hover:bg-primary-container transition-all">
            LOAD ALL DASAKAMS
          </button>
</div>
</div>
</section>
</main>
{/*  Footer Implementation  */}

    </>
  );
}