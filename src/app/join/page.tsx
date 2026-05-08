import { joinClassOptions } from "@/content/classes";

export default function JoinPage() {
  return (
    <main className="flex-grow pt-24 pb-section-padding px-gutter">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-stack-lg">
          <h1 className="font-display-xl text-display-xl text-inverse-surface mb-4">
            Embark on Your Spiritual Journey
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Join our sacred circle and learn with a simpler public enrollment flow.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-stack-md">
          <div className="lg:col-span-7">
            <div className="tonal-layer p-stack-lg rounded-xl">
              <h2 className="font-headline-md text-headline-md text-primary mb-stack-sm">
                Class Registration
              </h2>
              <form className="space-y-stack-sm">
                <div className="space-y-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant uppercase" htmlFor="name">
                    Full Name
                  </label>
                  <input className="w-full bg-surface-container-lowest border border-outline-variant p-4 rounded-lg font-body-md form-input-focus transition-all" id="name" placeholder="Enter your full name" type="text" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-label-sm text-label-sm text-on-surface-variant uppercase" htmlFor="email">
                      Email Address
                    </label>
                    <input className="w-full bg-surface-container-lowest border border-outline-variant p-4 rounded-lg font-body-md form-input-focus transition-all" id="email" placeholder="email@example.com" type="email" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-label-sm text-label-sm text-on-surface-variant uppercase" htmlFor="phone">
                      Phone Number
                    </label>
                    <input className="w-full bg-surface-container-lowest border border-outline-variant p-4 rounded-lg font-body-md form-input-focus transition-all" id="phone" placeholder="+91 00000 00000" type="tel" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant uppercase" htmlFor="class">
                    Preferred Class
                  </label>
                  <select className="w-full bg-surface-container-lowest border border-outline-variant p-4 rounded-lg font-body-md form-input-focus transition-all appearance-none" defaultValue="" id="class">
                    <option disabled value="">
                      Select a class
                    </option>
                    {joinClassOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-label-sm text-label-sm text-on-surface-variant uppercase" htmlFor="notes">
                    Notes
                  </label>
                  <textarea
                    className="w-full min-h-32 bg-surface-container-lowest border border-outline-variant p-4 rounded-lg font-body-md form-input-focus transition-all"
                    id="notes"
                    placeholder="Tell us which class, age group, or timing you are interested in."
                  />
                </div>
                <div className="pt-4">
                  <button className="w-full bg-secondary-fixed text-on-secondary-fixed font-headline-md text-headline-md py-4 rounded-full shadow-lg hover:brightness-105 transition-all transform active:scale-95" type="submit">
                    Submit Application
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-stack-sm">
            <div className="tonal-layer p-stack-sm rounded-xl border-l-4 border-secondary-fixed">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'opsz' 32" }}>
                  info
                </span>
                <div>
                  <h3 className="font-label-sm text-label-sm text-on-surface uppercase mb-1">
                    Session Details
                  </h3>
                  <p className="text-on-surface-variant text-sm">
                    Most classes are held on weekends via Zoom. Recordings and PDFs can be
                    shared after the public content workflow is finalized.
                  </p>
                </div>
              </div>
            </div>

            <div className="tonal-layer overflow-hidden rounded-xl h-48 relative">
              <img
                alt="Devotional diya and texts"
                className="w-full h-full object-cover opacity-80"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_E-HpNC0tsuppugnHUAmrrZ9uih91-wTu1H03K2JDv2BEU9T_nGFCTHeucZscrDDyvwQX3W7SgT0k8VnQqs0jiJZ7CRFDLW8ST3LdgL5TgKoeEj0pWHud8POelEpOPkHGE6qbJFoNKQKss0BK7i_ByWqDYwBlFcGwynENxyLMGr74V4wV4nkIJ5exTOu82DPSFPPRFXs3z_C7V-ad1r5uKVKHsp4XZXF7On6thE5yN8LJiKQXXX_SxHrr_802dfM4xjUuT-_PehV_"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dim to-transparent flex items-end p-6">
                <p className="font-headline-md text-primary italic text-lg leading-tight">
                  "Learn the rhythm of the divine."
                </p>
              </div>
            </div>

            <div className="tonal-layer p-stack-sm rounded-xl border border-secondary-fixed bg-secondary-container/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'wght' 600" }}>
                    check
                  </span>
                </div>
                <h3 className="font-label-sm text-label-sm text-on-surface uppercase">
                  Upon Submission
                </h3>
              </div>
              <p className="text-sm text-on-surface-variant mb-4">
                This form is still a static UI right now, but the contact paths are real and
                no login is required anywhere in the experience.
              </p>
              <a
                className="inline-flex items-center justify-center gap-2 w-full bg-[#25D366] text-white py-3 rounded-lg font-label-sm text-label-sm hover:brightness-110 transition-all"
                href="https://wa.me/919876543210"
              >
                <span className="material-symbols-outlined">chat</span>
                JOIN WHATSAPP COMMUNITY
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
