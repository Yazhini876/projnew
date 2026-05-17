import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-inverse-surface/40 z-10" />
        <img
          alt="Temple courtyard background"
          className="absolute inset-0 w-full h-full object-cover"
          src="/images/aboutus_hero.png"
        />
        <div className="relative z-20 text-center px-gutter">
          <h1 className="font-display-xl text-display-xl text-on-primary mb-stack-sm text-shadow-sm">
            Preserving Eternal Echoes
          </h1>
          <p className="font-body-lg text-body-lg text-on-primary max-w-2xl mx-auto opacity-90">
            Bridging ancient Sanskrit traditions and modern digital accessibility through
            simple public learning experiences.
          </p>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center animate-bounce text-on-primary opacity-80">
          <span className="text-sm font-label-sm uppercase tracking-widest mb-2">Scroll</span>
          <span className="material-symbols-outlined">keyboard_arrow_down</span>
        </div>
      </section>

      <section className="py-section-padding max-w-container-max mx-auto px-gutter grid md:grid-cols-12 gap-stack-lg items-center">
        <div className="md:col-span-7 space-y-stack-md">
          <div className="space-y-4">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-[0.2em]">
              Our Heritage
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-background gold-flourish inline-block">
              The Journey of Stotra Dhwani
            </h2>
          </div>
          <div className="space-y-6 text-on-surface-variant font-body-lg">
            <p>
              Stotra Dhwani is being shaped as a calm, fully public space for devotional
              learning, guided recitation, and class discovery.
            </p>
            <p>
              The platform focuses on preserving correct chanting traditions while making
              them easier to access on modern devices, especially for students who prefer a
              simpler and less technical experience.
            </p>
            <p>
              The current site direction intentionally removes account friction and keeps
              the experience centered on shlokas, class details, contact, and study assets.
            </p>
          </div>
        </div>
        <div className="md:col-span-5 relative group">
          <div className="absolute inset-0 bg-secondary-fixed/10 -rotate-3 rounded-xl transition-transform group-hover:rotate-0" />
          <img
            alt="Ancient manuscript"
            className="relative z-10 w-full aspect-[4/5] object-cover rounded-xl shadow-lg border border-outline-variant/30"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuALWXexxg8BpcsjzfgPQ92q6V4Il9s3kg593y4UTBwauTwu2B6HM-k1oDvitut7eVKvrYMwq2S2KnJZOdP4XCPjPfiC7LCKuPR2AlN4FQ4rJVV4lQWXtYfDev2D3ruKpQctGW099S5JBcTSryRArij10bwjUBlZF1Vrypx-j5_palJeI8Ndhr4910HCIy8IRLSZEZIbGMM6VDVyP8Sa-BzwTbDVCVx5IEh0jiUwJDvURojZZSMqNqtJoL2Gp_xWdIHhJZtOODjnF9Bd"
          />
        </div>
      </section>

      <section className="py-section-padding bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-stack-lg space-y-4">
            <h2 className="font-headline-lg text-headline-lg text-on-background">
              Rooted in Purpose
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto">
              The public version of the site is being refined around a few core promises.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest p-stack-md rounded-xl border border-outline-variant/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary">auto_stories</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">Authenticity</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Guided learning should preserve correct pronunciation and devotional context.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-stack-md rounded-xl border border-outline-variant/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-secondary">public</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">Accessibility</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Every major section should stay open to all visitors without sign-in barriers.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-stack-md rounded-xl border border-outline-variant/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-tertiary-fixed rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-on-tertiary-fixed-variant">diversity_3</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">Continuity</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Classes, videos, and downloadable notes should feel like one continuous learning journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-padding bg-surface-container-high">
        <div className="max-w-container-max mx-auto px-gutter text-center space-y-stack-md">
          <h2 className="font-headline-lg text-headline-lg">Begin Your Spiritual Journey</h2>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Explore the library or review current classes to see what is actively being taught.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link className="bg-secondary text-on-secondary px-8 py-3 rounded-full font-label-sm shadow-lg hover:brightness-110 transition-all" href="/library">
              Browse Library
            </Link>
            <Link className="border-2 border-secondary text-secondary px-8 py-3 rounded-full font-label-sm hover:bg-secondary/5 transition-all" href="/classes">
              Join Live Classes
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
