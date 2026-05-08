import Link from "next/link";
import Image from "next/image";

export default function Page() {
  return (
    <>
      {/*  Registration Form Section  */}
      
{/*  Main Content Area  */}
<main className="flex-grow pt-stack-lg pb-section-padding px-gutter">
<div className="max-w-4xl mx-auto">
{/*  Hero Header for Registration  */}
<div className="text-center mb-stack-lg">
<h1 className="font-display-xl text-display-xl text-inverse-surface mb-4">Embark on Your Spiritual Journey</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                    Join our sacred circle and master the art of traditional chanting with expert guidance.
                </p>
</div>
{/*  Registration Bento/Card Layout  */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-stack-md">
{/*  Registration Form Column  */}
<div className="lg:col-span-7">
<div className="tonal-layer p-stack-lg rounded-xl">
<h2 className="font-headline-md text-headline-md text-primary mb-stack-sm">Class Registration</h2>
<form className="space-y-stack-sm">
<div className="space-y-1">
<label className="font-label-sm text-label-sm text-on-surface-variant uppercase" htmlFor="name">Full Name</label>
<input className="w-full bg-surface-container-lowest border border-outline-variant p-4 rounded-lg font-body-md form-input-focus transition-all" id="name" placeholder="Enter your full name" type="text"/>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<div className="space-y-1">
<label className="font-label-sm text-label-sm text-on-surface-variant uppercase" htmlFor="email">Email Address</label>
<input className="w-full bg-surface-container-lowest border border-outline-variant p-4 rounded-lg font-body-md form-input-focus transition-all" id="email" placeholder="email@example.com" type="email"/>
</div>
<div className="space-y-1">
<label className="font-label-sm text-label-sm text-on-surface-variant uppercase" htmlFor="phone">Phone Number</label>
<input className="w-full bg-surface-container-lowest border border-outline-variant p-4 rounded-lg font-body-md form-input-focus transition-all" id="phone" placeholder="+91 00000 00000" type="tel"/>
</div>
</div>
<div className="space-y-1">
<label className="font-label-sm text-label-sm text-on-surface-variant uppercase" htmlFor="class">Preferred Class</label>
<select className="w-full bg-surface-container-lowest border border-outline-variant p-4 rounded-lg font-body-md form-input-focus transition-all appearance-none" id="class">
<option disabled value="">Select a stotra class</option>
<option value="vishnu">Vishnu Sahasranamam (Beginners)</option>
<option value="lalitha">Lalitha Sahasranamam</option>
<option value="hanuman">Hanuman Chalisa &amp; Sankat Mochan</option>
<option value="basic">Basic Sanskrit Pronunciation</option>
</select>
</div>
<div className="pt-4">
<button className="w-full bg-secondary-fixed text-on-secondary-fixed font-headline-md text-headline-md py-4 rounded-full shadow-lg hover:brightness-105 transition-all transform active:scale-95" type="submit">
                                    Submit Application
                                </button>
</div>
</form>
</div>
</div>
{/*  Info & Success/Next Steps Column  */}
<div className="lg:col-span-5 space-y-stack-sm">
{/*  Information Card  */}
<div className="tonal-layer p-stack-sm rounded-xl border-l-4 border-secondary-fixed">
<div className="flex items-start gap-4">
<span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'opsz' 32" }}>info</span>
<div>
<h3 className="font-label-sm text-label-sm text-on-surface uppercase mb-1">Session Details</h3>
<p className="text-on-surface-variant text-sm">Most classes are held on weekends via Zoom. Recordings are provided for all registered students.</p>
</div>
</div>
</div>
{/*  Visual Accent Card  */}
<div className="tonal-layer overflow-hidden rounded-xl h-48 relative">
<img className="w-full h-full object-cover opacity-80" data-alt="A serene close-up of a traditional Indian oil lamp (diya) burning brightly against a soft, out-of-focus background of golden marigold flowers and sacred texts. The lighting is warm and ethereal, capturing a mood of peaceful devotion and ancient wisdom. The visual style is minimalist and high-quality, perfectly aligning with the sacred serenity and cream-toned aesthetic of the brand." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_E-HpNC0tsuppugnHUAmrrZ9uih91-wTu1H03K2JDv2BEU9T_nGFCTHeucZscrDDyvwQX3W7SgT0k8VnQqs0jiJZ7CRFDLW8ST3LdgL5TgKoeEj0pWHud8POelEpOPkHGE6qbJFoNKQKss0BK7i_ByWqDYwBlFcGwynENxyLMGr74V4wV4nkIJ5exTOu82DPSFPPRFXs3z_C7V-ad1r5uKVKHsp4XZXF7On6thE5yN8LJiKQXXX_SxHrr_802dfM4xjUuT-_PehV_"/>
<div className="absolute inset-0 bg-gradient-to-t from-surface-dim to-transparent flex items-end p-6">
<p className="font-headline-md text-primary italic text-lg leading-tight">"Learn the rhythm of the divine."</p>
</div>
</div>
{/*  Success State Preview (Next Steps)  */}
<div className="tonal-layer p-stack-sm rounded-xl border border-secondary-fixed bg-secondary-container/10">
<div className="flex items-center gap-3 mb-4">
<div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center text-white">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'wght' 600" }}>check</span>
</div>
<h3 className="font-label-sm text-label-sm text-on-surface uppercase">Upon Approval</h3>
</div>
<p className="text-sm text-on-surface-variant mb-4">Once your application is reviewed, you'll receive a confirmation email. To stay updated instantly, join our community.</p>
<a className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] text-white py-3 rounded-lg font-label-sm text-label-sm hover:brightness-110 transition-all" href="#">
<span className="material-symbols-outlined">chat</span>
                            JOIN WHATSAPP COMMUNITY
                        </a>
</div>
</div>
</div>
</div>
</main>
{/*  Footer  */}

    </>
  );
}