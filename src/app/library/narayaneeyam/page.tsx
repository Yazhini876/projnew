import Link from "next/link";
import Image from "next/image";

export default function Page() {
  return (
    <>
      {/*  Hero Section  */}
      
<section className="hero-pattern py-section-padding text-on-primary">
<div className="max-w-container-max mx-auto px-gutter flex flex-col md:flex-row items-center gap-stack-lg">
<div className="md:w-3/5 space-y-stack-sm">
<div className="inline-block px-4 py-1 rounded-full border border-secondary-fixed text-secondary-fixed font-label-sm mb-4">
                        Sacred Sanskrit Epic
                    </div>
<h1 className="font-display-xl text-display-xl mb-stack-sm">Narayaneeyam</h1>
<p className="font-body-lg text-body-lg text-surface-variant max-w-xl opacity-90">
                        A condensed version of the Bhagavata Purana, written by Melpathur Narayana Bhattathiri. 
                        Experience the 100 Dasakams that describe the major incarnations of Lord Vishnu in exquisite poetic form.
                    </p>
<div className="flex gap-4 pt-4">
<Link href="/library/narayaneeyam/1" className="bg-secondary-fixed text-on-secondary-fixed px-8 py-3 rounded-full font-label-sm hover:brightness-110 transition-all">Start Reciting</Link>
<Link href="/library/narayaneeyam/all-dasakams" className="border border-on-primary text-on-primary px-8 py-3 rounded-full font-label-sm hover:bg-on-primary hover:text-inverse-surface transition-all">Learn More</Link>
</div>
</div>
<div className="md:w-2/5 flex justify-center">
<div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-secondary-fixed/30 p-4">
<img className="w-full h-full object-cover rounded-full shadow-2xl" data-alt="A sacred Hindu text illustration featuring Lord Krishna in a golden aura, styled as a classical South Indian mural with vibrant hues of blue and gold. The atmosphere is celestial and divine, with soft glowing particles surrounding the central figure, evoking a sense of ancient spiritual wisdom and devotion." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIay5NHaCI-B3e4KcmeQehykGG741u7r-9LvzTGX01hErqM30RzZI0cVoi0fAwXelvmHx9ezy48zPtoSO7aEGDrr7fsJUrz54IpyFs3ubBP0kqCo1_6epg-zM6DHxTheeOQcN3k2M0omdVOFwz2L9cImslbCjTACSz5c4oHUtKDglJ-fLGxP0y52P1JKndOK3YnGsdJsoasmJwttva_d_Az5Aj6q69H4zRrGSfg0g0GsUBUYfTOjJ-DEl4Hbu3ipqCBAdXB5Mwuml4"/>
</div>
</div>
</div>
</section>
{/*  Dasakam Grid Section  */}
<section className="py-section-padding bg-background">
<div className="max-w-container-max mx-auto px-gutter">
<div className="flex flex-col md:flex-row justify-between items-end mb-stack-lg gap-4">
<div>
<h2 className="font-headline-lg text-headline-lg text-on-background mb-2">The Hundred Dasakams</h2>
<p className="text-on-surface-variant font-body-md">Browse the complete collection of verses with video and text resources.</p>
</div>
<div className="flex items-center gap-stack-sm bg-surface-container-high p-1 rounded-lg">
<button className="px-4 py-2 bg-inverse-surface text-on-primary rounded-md font-label-sm">Grid View</button>
<button className="px-4 py-2 text-on-surface-variant hover:text-on-background rounded-md font-label-sm">List View</button>
</div>
</div>
{/*  Filters/Search  */}
<div className="mb-stack-md flex flex-wrap gap-4">
<div className="relative flex-1 min-w-[300px]">
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
<input className="w-full pl-12 pr-4 py-3 bg-white border border-outline-variant rounded-xl focus:ring-2 focus:ring-secondary-fixed focus:border-secondary outline-none transition-all font-body-md" placeholder="Search by Dasakam title or number..." type="text"/>
</div>
<select className="px-6 py-3 bg-white border border-outline-variant rounded-xl font-body-md text-on-surface-variant">
<option>All Dasakams</option>
<option>1-25: Early Incarnations</option>
<option>26-50: Prahlada &amp; Others</option>
<option>51-75: Krishna Leela</option>
<option>76-100: Final Devotion</option>
</select>
</div>
{/*  Bento Grid for Dasakams  */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
{/*  Dasakam 1: Sample  */}
<div className="glass-card p-6 rounded-2xl flex flex-col h-full hover:shadow-lg hover:border-secondary-fixed transition-all group border border-outline-variant">
<div className="flex justify-between items-start mb-4">
<span className="text-4xl font-display-xl text-secondary-fixed-dim/40 italic">01</span>
<span className="material-symbols-outlined text-secondary group-hover:scale-110 transition-transform" data-icon="star">star</span>
</div>
<Link href="/library/narayaneeyam/1">
<h3 className="font-headline-md text-headline-md mb-2 group-hover:text-secondary transition-colors hover:underline">Bhagavat-Swarupa</h3>
</Link>
<p className="text-on-surface-variant text-body-md mb-6 flex-grow">
                            Description of the glorious form of the Supreme Lord and the path of intense devotion.
                        </p>
<div className="space-y-3">
<Link className="flex items-center gap-3 text-on-surface font-label-sm hover:text-secondary transition-colors" href="/library/narayaneeyam/1">
<span className="material-symbols-outlined text-primary" data-icon="play_circle">play_circle</span>
                                Watch Video
                            </Link>
<div className="flex gap-4 border-t border-outline-variant pt-4">
<a className="flex-1 text-center py-2 bg-tertiary-fixed rounded-lg text-on-tertiary-fixed font-label-sm hover:brightness-95 transition-all" href="#">View PDF</a>
<a className="flex-1 text-center py-2 border border-outline-variant rounded-lg text-on-surface font-label-sm hover:bg-surface-container-high transition-all" href="#">Download</a>
</div>
</div>
</div>
{/*  Dasakam 2: Sample  */}
<div className="glass-card p-6 rounded-2xl flex flex-col h-full hover:shadow-lg hover:border-secondary-fixed transition-all group border border-outline-variant">
<div className="flex justify-between items-start mb-4">
<span className="text-4xl font-display-xl text-secondary-fixed-dim/40 italic">02</span>
<span className="material-symbols-outlined text-secondary" data-icon="star">star</span>
</div>
<Link href="/library/narayaneeyam/2">
<h3 className="font-headline-md text-headline-md mb-2 group-hover:text-secondary transition-colors hover:underline">Divine Excellence</h3>
</Link>
<p className="text-on-surface-variant text-body-md mb-6 flex-grow">
                            Comparing the path of Bhakti with Jnana and Karma, emphasizing the supremacy of devotion.
                        </p>
<div className="space-y-3">
<Link className="flex items-center gap-3 text-on-surface font-label-sm hover:text-secondary transition-colors" href="/library/narayaneeyam/2">
<span className="material-symbols-outlined text-primary" data-icon="play_circle">play_circle</span>
                                Watch Video
                            </Link>
<div className="flex gap-4 border-t border-outline-variant pt-4">
<a className="flex-1 text-center py-2 bg-tertiary-fixed rounded-lg text-on-tertiary-fixed font-label-sm hover:brightness-95 transition-all" href="#">View PDF</a>
<a className="flex-1 text-center py-2 border border-outline-variant rounded-lg text-on-surface font-label-sm hover:bg-surface-container-high transition-all" href="#">Download</a>
</div>
</div>
</div>
{/*  Dasakam 3: Sample  */}
<div className="glass-card p-6 rounded-2xl flex flex-col h-full hover:shadow-lg hover:border-secondary-fixed transition-all group border border-outline-variant">
<div className="flex justify-between items-start mb-4">
<span className="text-4xl font-display-xl text-secondary-fixed-dim/40 italic">03</span>
<span className="material-symbols-outlined text-secondary" data-icon="star">star</span>
</div>
<Link href="/library/narayaneeyam/3">
<h3 className="font-headline-md text-headline-md mb-2 group-hover:text-secondary transition-colors hover:underline">Bhakti-Mahima</h3>
</Link>
<p className="text-on-surface-variant text-body-md mb-6 flex-grow">
                            Glory of devotion and the qualifications of a true devotee in attaining the Lord.
                        </p>
<div className="space-y-3">
<Link className="flex items-center gap-3 text-on-surface font-label-sm hover:text-secondary transition-colors" href="/library/narayaneeyam/3">
<span className="material-symbols-outlined text-primary" data-icon="play_circle">play_circle</span>
                                Watch Video
                            </Link>
<div className="flex gap-4 border-t border-outline-variant pt-4">
<a className="flex-1 text-center py-2 bg-tertiary-fixed rounded-lg text-on-tertiary-fixed font-label-sm hover:brightness-95 transition-all" href="#">View PDF</a>
<a className="flex-1 text-center py-2 border border-outline-variant rounded-lg text-on-surface font-label-sm hover:bg-surface-container-high transition-all" href="#">Download</a>
</div>
</div>
</div>
{/*  Dasakam 4: Sample  */}
<div className="glass-card p-6 rounded-2xl flex flex-col h-full hover:shadow-lg hover:border-secondary-fixed transition-all group border border-outline-variant">
<div className="flex justify-between items-start mb-4">
<span className="text-4xl font-display-xl text-secondary-fixed-dim/40 italic">04</span>
<span className="material-symbols-outlined text-secondary" data-icon="star">star</span>
</div>
<Link href="/library/narayaneeyam/4">
<h3 className="font-headline-md text-headline-md mb-2 group-hover:text-secondary transition-colors hover:underline">Vaikuntha-Varnana</h3>
</Link>
<p className="text-on-surface-variant text-body-md mb-6 flex-grow">
                            A vivid description of Vaikuntha, the abode of Narayana, and the bliss of His presence.
                        </p>
<div className="space-y-3">
<Link className="flex items-center gap-3 text-on-surface font-label-sm hover:text-secondary transition-colors" href="/library/narayaneeyam/4">
<span className="material-symbols-outlined text-primary" data-icon="play_circle">play_circle</span>
                                Watch Video
                            </Link>
<div className="flex gap-4 border-t border-outline-variant pt-4">
<a className="flex-1 text-center py-2 bg-tertiary-fixed rounded-lg text-on-tertiary-fixed font-label-sm hover:brightness-95 transition-all" href="#">View PDF</a>
<a className="flex-1 text-center py-2 border border-outline-variant rounded-lg text-on-surface font-label-sm hover:bg-surface-container-high transition-all" href="#">Download</a>
</div>
</div>
</div>
{/*  Repeating Pattern for visualization (5-12)  */}
<div className="lg:col-span-2 xl:col-span-2 glass-card p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-center border border-secondary-fixed/50 bg-secondary-container/10">
<div className="w-full md:w-1/3">
<img className="w-full h-48 object-cover rounded-xl shadow-md" data-alt="A serene landscape featuring a sacred temple reflecting in a still lake at dawn. The morning mist and soft golden sunlight create an ethereal, peaceful environment consistent with the sacred serenity theme of the brand, emphasizing tranquility and spiritual resonance." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwtWGxJ0k1jdwhQTGihMBuAA55nMSBxl4pr8NoLmYgLW63LcKxUlFEQbOI0ig6wC32bVkRSr0Cv2Z_W7iZu79xShGxRFw0zkvl5rLMDXESBg_hQRP0jbbCe5Em6vxLRnn66vxFxgkz3kVypXwVqLlFbmY65-_10FwzM99wxvdrfItjf1YzOebIzYd2KbQfit9yj-_bfQ8q-aKBTUnjPYByS_c0fLzJPMiabR4yb1ji1WuTxyZax2llAj1otbIu7jT4WsftW_5xdUpm"/>
</div>
<div className="w-full md:w-2/3">
<div className="flex items-center gap-2 text-secondary font-label-sm mb-2">
<span className="material-symbols-outlined text-sm" data-icon="auto_stories">auto_stories</span>
                                FEATURED DASAKAM
                            </div>
<h3 className="font-headline-lg text-headline-lg mb-4">Dasakam 38: Prahlada Charitam</h3>
<p className="text-on-surface-variant font-body-md mb-6">Explore the powerful story of young Prahlada and the Narasimha incarnation. This Dasakam is revered for its protective energy and profound philosophical insights into absolute faith.</p>
<Link href="/library/narayaneeyam/38" className="bg-secondary-fixed text-on-secondary-fixed px-6 py-2 rounded-full font-label-sm hover:brightness-110 transition-all inline-block">Explore Full Dasakam</Link>
</div>
</div>
{/*  Small placeholder cards for the remaining grid feel  */}
<div className="glass-card p-6 rounded-2xl border border-outline-variant opacity-80 hover:opacity-100 transition-opacity">
<span className="text-2xl font-display-xl text-outline-variant mb-2 block">05</span>
<h4 className="font-headline-md text-headline-md mb-2">Creation of the Universe</h4>
<p className="text-sm text-on-surface-variant mb-4">Detailed narration of how the supreme being initiated the cosmic creation.</p>
<div className="flex justify-between items-center text-primary">
<span className="material-symbols-outlined" data-icon="videocam">videocam</span>
<span className="material-symbols-outlined" data-icon="download">download</span>
</div>
</div>
<div className="glass-card p-6 rounded-2xl border border-outline-variant opacity-80 hover:opacity-100 transition-opacity">
<span className="text-2xl font-display-xl text-outline-variant mb-2 block">06</span>
<h4 className="font-headline-md text-headline-md mb-2">Primary Creation</h4>
<p className="text-sm text-on-surface-variant mb-4">The manifestation of Brahma and the initial stages of the world process.</p>
<div className="flex justify-between items-center text-primary">
<span className="material-symbols-outlined" data-icon="videocam">videocam</span>
<span className="material-symbols-outlined" data-icon="download">download</span>
</div>
</div>
</div>
{/*  Pagination/Load More  */}
<div className="mt-stack-lg flex flex-col items-center gap-stack-sm">
<Link href="/library/narayaneeyam/all-dasakams" className="bg-inverse-surface text-on-primary px-12 py-4 rounded-full font-label-sm hover:bg-primary transition-all shadow-lg flex items-center gap-2">
                        View All Dasakams
                        <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
</Link>
<p className="text-outline font-label-sm">Showing 6 of 100 Dasakams</p>
</div>
</div>
</section>
{/*  Newsletter / Join  */}
<section className="bg-surface-container py-section-padding">
<div className="max-w-container-max mx-auto px-gutter text-center">
<div className="max-w-2xl mx-auto">
<span className="material-symbols-outlined text-secondary text-5xl mb-4" data-icon="forum">forum</span>
<h2 className="font-headline-lg text-headline-lg mb-4">Join Our Narayaneeyam Study Group</h2>
<p className="text-on-surface-variant mb-stack-md font-body-lg">Get notified when new tutorial videos are uploaded and join our weekly group chanting sessions on Saturdays.</p>
<div className="flex flex-col sm:flex-row gap-3 justify-center">
<input className="px-6 py-4 rounded-full border border-outline-variant focus:ring-2 focus:ring-secondary min-w-[300px]" placeholder="Enter your email" type="email"/>
<button className="bg-secondary text-on-secondary px-8 py-4 rounded-full font-label-sm hover:brightness-110 transition-all">Subscribe Now</button>
</div>
</div>
</div>
</section>


    </>
  );
}