import Link from "next/link";
import Image from "next/image";

export default function Page() {
  return (
    <>
      {/*  Hero Section  */}
      
<main className="min-h-screen">
{/*  Hero Title Section  */}
<section className="pt-stack-lg pb-stack-md px-gutter text-center bg-surface-container-low">
<div className="max-w-container-max mx-auto">
<h1 className="font-display-xl text-display-xl text-primary mb-4">Connect With Us</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                    Have questions about our classes or shloka library? We are here to guide you on your spiritual journey.
                </p>
</div>
</section>
{/*  Contact Section  */}
<section className="py-section-padding px-gutter">
<div className="max-w-container-max mx-auto">
<div className="grid grid-cols-1 md:grid-cols-12 gap-stack-lg items-start">
{/*  Left Side: Contact Information  */}
<div className="md:col-span-5 space-y-stack-md">
<div className="space-y-stack-sm">
<h2 className="font-headline-lg text-headline-lg text-primary">Get in Touch</h2>
<p className="font-body-md text-body-md text-on-surface-variant">
                                We're always open to hear from our students and well-wishers. Reach out to us through any of these channels.
                            </p>
</div>
<div className="space-y-6">
<div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-outline-variant contact-shadow">
<div className="bg-primary-container p-3 rounded-full text-primary">
<span className="material-symbols-outlined">call</span>
</div>
<div>
<h4 className="font-label-sm text-on-surface-variant uppercase mb-1">Phone</h4>
<p className="font-body-lg text-primary font-semibold tracking-wide">+91 98765 43210</p>
</div>
</div>
<div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-outline-variant contact-shadow">
<div className="bg-primary-container p-3 rounded-full text-primary">
<span className="material-symbols-outlined">mail</span>
</div>
<div>
<h4 className="font-label-sm text-on-surface-variant uppercase mb-1">Email</h4>
<p className="font-body-lg text-primary font-semibold">info@stotradhwani.com</p>
</div>
</div>
<div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-outline-variant contact-shadow">
<div className="bg-primary-container p-3 rounded-full text-primary">
<span className="material-symbols-outlined">location_on</span>
</div>
<div>
<h4 className="font-label-sm text-on-surface-variant uppercase mb-1">Address</h4>
<p className="font-body-lg text-primary font-semibold">Chennai, Tamil Nadu, India</p>
</div>
</div>
</div>
{/*  Map Integration Placeholder  */}
<div className="rounded-xl overflow-hidden border border-outline-variant contact-shadow h-[250px] relative">
<img className="w-full h-full object-cover" data-alt="A stylized, minimalist map illustration of Chennai, India, rendered in a soft cream and lilac palette. The map shows simplified street patterns and major landmarks with a golden marker pinpointing a location. The lighting is warm and clean, mirroring the serene light-mode aesthetic of a spiritual learning platform." data-location="Chennai" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVDaSLbRNiREQoEPF1n6WOhtWKG_eE4jyRxcsW0mEWK4_UPYpdefLxwSYn4K2xbIyYLH-mUNpMn2JknCSIcs8fvea0H364xL4cWuR2LMaQF9W9F2RpNVnr9Siu6EUPcZoUChXec4Swxbm2RkYnzMVAb_9gDprDrbRULAK_8lUrF0ZbW6goRSobqo3xDXAOtSINjRWXm7Mh2TGY0zb-xgArZakRi-fsh8kXf79sPfYb9uTIRrv4U2__96WmNJBuOa6gwb7MOfxZvGSC"/>
<div className="absolute inset-0 bg-primary/10 pointer-events-none"></div>
</div>
</div>
{/*  Right Side: Contact Form  */}
<div className="md:col-span-7">
<div className="bg-surface-container-high p-8 md:p-stack-lg rounded-3xl border border-outline-variant contact-shadow">
<div className="mb-stack-md">
<h3 className="font-headline-md text-headline-md text-on-background mb-2">Send a Message</h3>
<p className="text-on-surface-variant font-body-md">Fill out the form below and our team will get back to you within 24 hours.</p>
</div>
<form action="#" className="space-y-6">
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="space-y-2">
<label className="font-label-sm text-on-surface-variant uppercase ml-1">Your Name</label>
<input className="w-full px-4 py-3 rounded-xl bg-surface-bright border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all placeholder:text-outline" placeholder="Enter your name" type="text"/>
</div>
<div className="space-y-2">
<label className="font-label-sm text-on-surface-variant uppercase ml-1">Your Email</label>
<input className="w-full px-4 py-3 rounded-xl bg-surface-bright border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all placeholder:text-outline" placeholder="email@example.com" type="email"/>
</div>
</div>
<div className="space-y-2">
<label className="font-label-sm text-on-surface-variant uppercase ml-1">Subject</label>
<input className="w-full px-4 py-3 rounded-xl bg-surface-bright border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all placeholder:text-outline" placeholder="What is this regarding?" type="text"/>
</div>
<div className="space-y-2">
<label className="font-label-sm text-on-surface-variant uppercase ml-1">Message</label>
<textarea className="w-full px-4 py-3 rounded-xl bg-surface-bright border border-outline-variant focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all placeholder:text-outline resize-none" placeholder="Write your message here..." rows={5}></textarea>
</div>
<button className="w-full md:w-auto bg-secondary-fixed text-on-secondary-fixed font-label-sm uppercase tracking-widest px-10 py-4 rounded-full shadow-lg hover:shadow-xl hover:bg-secondary transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2" type="submit">
                                    Send Message
                                    <span className="material-symbols-outlined text-[20px]">send</span>
</button>
</form>
</div>
</div>
</div>
</div>
</section>
</main>
{/*  Footer  */}

    </>
  );
}