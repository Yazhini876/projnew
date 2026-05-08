"use client";

import { useState, FormEvent } from "react";

export default function Page() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const nextErrors: Record<string, string> = {};

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || name.length < 2) nextErrors.name = "Please enter your name.";
    if (!email || !email.includes("@")) nextErrors.email = "Please enter a valid email.";
    if (!subject) nextErrors.subject = "Please enter a subject.";
    if (!message || message.length < 10) nextErrors.message = "Please write a message (at least 10 characters).";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    form.reset();
  }

  return (
    <main className="min-h-screen">
      <section className="pt-stack-lg pb-stack-md px-gutter text-center bg-surface-container-low">
        <div className="max-w-container-max mx-auto">
          <h1 className="font-display-xl text-display-xl text-primary mb-4">Connect With Us</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Have questions about our classes or shloka library? We are here to guide you on your spiritual journey.
          </p>
        </div>
      </section>

      <section className="py-section-padding px-gutter">
        <div className="max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-stack-lg items-start">
            <div className="md:col-span-5 space-y-stack-md">
              <div className="space-y-stack-sm">
                <h2 className="font-headline-lg text-headline-lg text-primary">Get in Touch</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  We are always open to hear from our students and well-wishers. Reach out to us through any of these channels.
                </p>
              </div>
              <div className="space-y-4 md:space-y-6">
                <div className="flex items-start gap-4 p-4 md:p-6 bg-white rounded-xl border border-outline-variant contact-shadow">
                  <div className="bg-primary-container p-3 rounded-full text-primary shrink-0">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div>
                    <h4 className="font-label-sm text-on-surface-variant mb-1">Phone</h4>
                    <p className="font-body-lg text-primary font-semibold tracking-wide">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 md:p-6 bg-white rounded-xl border border-outline-variant contact-shadow">
                  <div className="bg-primary-container p-3 rounded-full text-primary shrink-0">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div>
                    <h4 className="font-label-sm text-on-surface-variant mb-1">Email</h4>
                    <p className="font-body-lg text-primary font-semibold">info@stotradhwani.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 md:p-6 bg-white rounded-xl border border-outline-variant contact-shadow">
                  <div className="bg-primary-container p-3 rounded-full text-primary shrink-0">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                  <div>
                    <h4 className="font-label-sm text-on-surface-variant mb-1">Address</h4>
                    <p className="font-body-lg text-primary font-semibold">Chennai, Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-outline-variant contact-shadow h-[200px] md:h-[250px] relative bg-surface-container-low">
                <img className="w-full h-full object-cover opacity-60" alt="Chennai location" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVDaSLbRNiREQoEPF1n6WOhtWKG_eE4jyRxcsW0mEWK4_UPYpdefLxwSYn4K2xbIyYLH-mUNpMn2JknCSIcs8fvea0H364xL4cWuR2LMaQF9W9F2RpNVnr9Siu6EUPcZoUChXec4Swxbm2RkYnzMVAb_9gDprDrbRULAK_8lUrF0ZbW6goRSobqo3xDXAOtSINjRWXm7Mh2TGY0zb-xgArZakRi-fsh8kXf79sPfYb9uTIRrv4U2__96WmNJBuOa6gwb7MOfxZvGSC" />
                <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
                  <span className="bg-white/90 text-on-surface px-4 py-2 rounded-full text-sm font-label-sm shadow-sm">Map coming soon</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="bg-surface-container-high p-6 md:p-stack-lg rounded-2xl md:rounded-3xl border border-outline-variant contact-shadow">
                <div className="mb-stack-md">
                  <h3 className="font-headline-md text-headline-md text-on-background mb-2">Send a Message</h3>
                  <p className="text-on-surface-variant font-body-md">Fill out the form below and our team will get back to you within 24 hours.</p>
                </div>

                {submitted && (
                  <div className="mb-6 p-4 rounded-xl bg-secondary-container/30 border border-secondary-container text-on-secondary-container text-sm">
                    Thank you — we will reply within 24 hours.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                    <div className="space-y-2">
                      <label className="font-label-sm text-on-surface-variant ml-1" htmlFor="contact-name">Your Name</label>
                      <input
                        id="contact-name"
                        name="name"
                        className="w-full px-4 py-4 rounded-xl bg-surface-bright border border-outline-variant form-input-focus transition-all placeholder:text-outline text-base"
                        placeholder="Enter your name"
                        type="text"
                      />
                      {errors.name && <p className="text-error text-sm mt-1">{errors.name}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="font-label-sm text-on-surface-variant ml-1" htmlFor="contact-email">Your Email</label>
                      <input
                        id="contact-email"
                        name="email"
                        className="w-full px-4 py-4 rounded-xl bg-surface-bright border border-outline-variant form-input-focus transition-all placeholder:text-outline text-base"
                        placeholder="email@example.com"
                        type="email"
                      />
                      {errors.email && <p className="text-error text-sm mt-1">{errors.email}</p>}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="font-label-sm text-on-surface-variant ml-1" htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      className="w-full px-4 py-4 rounded-xl bg-surface-bright border border-outline-variant form-input-focus transition-all placeholder:text-outline text-base"
                      placeholder="What is this regarding?"
                      type="text"
                    />
                    {errors.subject && <p className="text-error text-sm mt-1">{errors.subject}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="font-label-sm text-on-surface-variant ml-1" htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      className="w-full px-4 py-4 rounded-xl bg-surface-bright border border-outline-variant form-input-focus transition-all placeholder:text-outline resize-none text-base"
                      placeholder="Write your message here..."
                      rows={5}
                    />
                    {errors.message && <p className="text-error text-sm mt-1">{errors.message}</p>}
                  </div>
                  <button
                    className="w-full md:w-auto bg-secondary-fixed text-on-secondary-fixed font-label-sm uppercase tracking-widest px-10 py-4 rounded-full shadow-lg hover:shadow-xl hover:bg-secondary transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                    type="submit"
                  >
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
  );
}