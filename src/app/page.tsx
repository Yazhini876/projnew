import Link from "next/link";

export default function Page() {
  return (
    <>
      {/*  Hero Section  */}
      
<section className="relative min-h-screen flex items-center pt-20">
<div className="absolute inset-0 z-0">
<img className="w-full h-full object-cover" alt="Temple" src="/images/home_hero.png" />
<div className="absolute inset-0 hero-gradient"></div>
</div>
<div className="relative z-10 max-w-container-max mx-auto px-gutter w-full pb-16">
<div className="max-w-2xl text-on-primary">
<h1 className="font-display-xl text-display-xl mb-stack-sm drop-shadow-lg">Experience the Power of Shlokas</h1>
<p className="font-body-lg text-body-lg mb-stack-lg opacity-90 leading-relaxed drop-shadow-md">
                    Ancient wisdom. Divine energy. Timeless peace. Join us in learning, chanting, and living the beauty of Sanskrit and Tamil stotras through structured digital guidance.
                </p>
<div className="flex flex-wrap gap-stack-sm">
<Link className="bg-secondary-fixed text-on-secondary-fixed px-6 py-3 md:px-10 md:py-4 rounded-full font-label-sm hover:brightness-110 transition-all inline-block text-center shadow-lg" href="/library">
                        LEARN SHLOKAS
</Link>
<span className="inline-flex items-center gap-2 border border-secondary-fixed/40 text-secondary-fixed/90 px-6 py-3 md:px-10 md:py-4 rounded-full font-label-sm select-none bg-black/30 backdrop-blur-sm">
<span className="material-symbols-outlined">play_circle</span>
                        WATCH VIDEOS — Coming Soon
                    </span>
</div>
</div>
</div>
<div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center animate-bounce text-on-primary opacity-80">
  <span className="text-sm font-label-sm uppercase tracking-widest mb-2">Scroll</span>
  <span className="material-symbols-outlined">keyboard_arrow_down</span>
</div>
</section>
{/*  Quick Access / Featured Cards  */}
<section className="py-section-padding bg-background relative z-20">
<div className="max-w-container-max mx-auto px-gutter">
<div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
{/*  Card 1  */}
<Link className="bg-surface-container-lowest p-stack-md rounded-xl border border-outline-variant sacred-glow group hover:-translate-y-1 transition-transform block" href="/library">
<div className="w-12 h-12 bg-surface-container-highest rounded-full flex items-center justify-center mb-4 text-secondary">
<span className="material-symbols-outlined">menu_book</span>
</div>
<h3 className="font-headline-md text-headline-md mb-2">Shloka Library</h3>
<p className="font-body-md text-on-surface-variant mb-4">Explore by deity, language, and difficulty level.</p>
<span className="text-secondary font-label-sm flex items-center gap-1 group-hover:gap-2 transition-all">Explore <span className="material-symbols-outlined text-[18px]">arrow_forward</span></span>
</Link>
{/*  Card 2  */}
<div className="bg-surface-container-lowest p-stack-md rounded-xl border border-outline-variant sacred-glow">
<div className="w-12 h-12 bg-surface-container-highest rounded-full flex items-center justify-center mb-4 text-secondary">
<span className="material-symbols-outlined">smart_display</span>
</div>
<h3 className="font-headline-md text-headline-md mb-2">Video Classes</h3>
<p className="font-body-md text-on-surface-variant mb-4">Watch high-quality recordings on YouTube.</p>
<span className="inline-flex items-center gap-1 font-label-sm text-outline">
<span className="px-2 py-0.5 rounded-full bg-surface-container-high text-[11px] uppercase tracking-wider">Coming Soon</span>
</span>
</div>
{/*  Card 3  */}
<div className="bg-surface-container-lowest p-stack-md rounded-xl border border-outline-variant sacred-glow">
<div className="w-12 h-12 bg-surface-container-highest rounded-full flex items-center justify-center mb-4 text-secondary">
<span className="material-symbols-outlined">event</span>
</div>
<h3 className="font-headline-md text-headline-md mb-2">Upcoming Events</h3>
<p className="font-body-md text-on-surface-variant mb-4">Stay updated on classes, parayanams &amp; more.</p>
<span className="inline-flex items-center gap-1 font-label-sm text-outline">
<span className="px-2 py-0.5 rounded-full bg-surface-container-high text-[11px] uppercase tracking-wider">Coming Soon</span>
</span>
</div>
{/*  Card 4  */}
<div className="bg-surface-container-lowest p-stack-md rounded-xl border border-outline-variant sacred-glow">
<div className="w-12 h-12 bg-surface-container-highest rounded-full flex items-center justify-center mb-4 text-secondary">
<span className="material-symbols-outlined">group</span>
</div>
<h3 className="font-headline-md text-headline-md mb-2">Parayanam</h3>
<p className="font-body-md text-on-surface-variant mb-4">Join group chanting and sacred recitations.</p>
<span className="inline-flex items-center gap-1 font-label-sm text-outline">
<span className="px-2 py-0.5 rounded-full bg-surface-container-high text-[11px] uppercase tracking-wider">Coming Soon</span>
</span>
</div>
</div>
</div>
</section>
{/*  Shloka Categories  */}
<section className="py-section-padding bg-surface-container-low">
<div className="max-w-container-max mx-auto px-gutter">
<div className="text-center mb-stack-lg">
<h2 className="font-headline-lg text-headline-lg text-on-surface uppercase tracking-widest">Explore Shlokas By Deity</h2>
<div className="w-24 h-1 bg-secondary mx-auto mt-4"></div>
</div>
<div className="grid grid-cols-2 md:grid-cols-6 gap-stack-md">
{/*  Category Item  */}
<div className="flex flex-col items-center group">
<div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-3 md:mb-4 border-2 border-outline-variant group-hover:border-secondary transition-colors p-2">
<img className="w-full h-full object-cover rounded-full" alt="Lord Ganesha" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcAvaMeFj-a0V69pFkFU0DBod2F88h5lsSawzblwiA35DEiqZQPodGW94Ywt13Aua-GC65uE3i0SfP2poSixrHdGOiO_h_O1IzbBFaUS5f1dAcmFi0pkoI74zirjlvzk_92Bs_BqEvtQvhuBP5Ryvf4W9u7hFskDaIvLxZmOsyMDVrcaIteImuRYMZn32ngOQ31nSKgbfapwMsxqev1_CSjQHXBscRgULVbvIt5gFOjvnTZMvH8dXW3-6ShyXFcApD7FjCsVctkRkb" />
</div>
<span className="font-headline-md text-body-md font-semibold">Ganesha</span>
</div>
{/*  Repeat Categories  */}
<div className="flex flex-col items-center group">
<div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-3 md:mb-4 border-2 border-outline-variant group-hover:border-secondary transition-colors p-2">
<img className="w-full h-full object-cover rounded-full" alt="Lord Shiva" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNQ8xIhXI1oZb4EY8B0X01ATsrspeyiEnomi0wFaSDqzD4s7o2oKznr1Is43zLFZqRJLOxOe9ybVkofsd_MblMf6ff-DqZQbpEpiG20olZind4gxObvpqQFRFWf8uRRb-Aw-2f5UZifGmJYglJGEKIEqCeR1HYtZPJWGayujRsDJfnTMViSmCGwZ_UAk9zIQiG7qrtasrvxARv3dZrgB7_3GGXnh6bAJ7e0AKDVd7Up3498q0C3TpdKY09y235i1F-1bYEf9-VDBGc" />
</div>
<span className="font-headline-md text-body-md font-semibold">Shiva</span>
</div>
<div className="flex flex-col items-center group">
<div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-3 md:mb-4 border-2 border-outline-variant group-hover:border-secondary transition-colors p-2">
<img className="w-full h-full object-cover rounded-full" alt="Lord Vishnu" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1vxZZa39Ys1HyeLd34SP0PkzH4SXe0K6QIwVi3qo3jKnjHKdnZQTP9eG-832y_7eeW5-tw_EfF5GWnmaLkp6IoVZfv2loaADdsy5FX-YmIXeqTEdADSIxGqSBk8ut19LsWqNRq3CyegJ8hkkU8rTZYKdKT8VMgtdfctcH-g02JzbqJvXhGNHQhJiaEOvvNbGxwUUIiviEGSKguFD0i1KxGeKPA1VUyBQuq1AD4Qqh-CXfPLpy3qbe6YuZvS7wIAGwuUVXUBsDxMgb" />
</div>
<span className="font-headline-md text-body-md font-semibold">Vishnu</span>
</div>
<div className="flex flex-col items-center group">
<div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-3 md:mb-4 border-2 border-outline-variant group-hover:border-secondary transition-colors p-2">
<img className="w-full h-full object-cover rounded-full" alt="Goddess Devi" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAniCkuY3GGodZp7h0BXnQzILpjGvSBmdF-y_6ITeX9GN-xSWGByTEOav-kfStrI7POKujtKj5c310Ywww0eAQAi2LliLh3TkQkCd2EKUIeTyKNFChyZv6IS1-58R6cRM2QoVSb-iaf8QyRtk0fV5HWjo36ZcqFDQGEPZsWtuPlPZmRaMDddKN30bdAnwsvxsvCo_0BWMqGvz90rRf9WEq6dACVCWehpIhqEyNld7Kr15DLAx1jFEx-JaKz8ChclcP8cd5uRgpefI8" />
</div>
<span className="font-headline-md text-body-md font-semibold">Devi</span>
</div>
<div className="flex flex-col items-center group">
<div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-3 md:mb-4 border-2 border-outline-variant group-hover:border-secondary transition-colors p-2">
<img className="w-full h-full object-cover rounded-full" alt="Lord Subramanya" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOe2oybWjkiTogpV3IGjwHoNb18Pfw2dM1T_tivFfnsL7wugnD_7BGr3YI8lyXAvZJV_0cmS38ReYfe0iGJbLKTqjKL-PUUTFLmRdosxAkS7dxbGo2RQ-6sx0bUKMNxCoDYe615OFOHuc46P1WwONmFJrFjqwrqzTJ2P3wI25ggXgyPgD7Q7furackSm-H2k4_z8hfzf56zSZPr89rO-Cj7NRBczYTkXOdEsS1oxPtujaXrsBFcI4QeK-Mfu1Un3bWfXE_dn-oFx9w" />
</div>
<span className="font-headline-md text-body-md font-semibold">Subramanya</span>
</div>
<div className="flex flex-col items-center group">
<div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-3 md:mb-4 border-2 border-outline-variant group-hover:border-secondary transition-colors p-2">
<img className="w-full h-full object-cover rounded-full" alt="Navagraha" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsNXGPQd9xRgDbkfs_Jrdz6D0NKX-So8hdVXu3XZEnrKsWp18L6hr2DvbmD8UwfeZ_P1K6fPZtE_dX2e2KmxRF5BWUNKnthRTEAJYzRYjo36zyCS5r8Y6Z2DV64uNutGWhXtPz_4kMeqlk6YX52gks3WNnU_uDX5QYZpBWgQyAaCaEpstrzMdGgHjaB8npLsfL-I-AR1SbbKHM4Oo38309znhyKYCwnaDmvkCJ-HSbwSCUYJUjJh-VLepTQMvuyGwH6r1Ye2GQL22Q" />
</div>
<span className="font-headline-md text-body-md font-semibold">Navagraha</span>
</div>
</div>
<div className="text-center mt-stack-lg">
<Link className="text-secondary font-label-sm flex items-center justify-center gap-2 hover:opacity-80 transition-opacity" href="/library">
                    View All Shlokas <span className="material-symbols-outlined">arrow_forward</span>
</Link>
</div>
</div>
</section>
{/*  Content Split: Latest Videos & Announcements  */}
<section className="py-section-padding bg-background">
<div className="max-w-container-max mx-auto px-gutter">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-stack-lg">
{/*  Latest Videos Section (8 columns)  */}
            <div className="lg:col-span-8">
              <div className="flex justify-between items-center mb-stack-md">
                <h2 className="font-headline-lg text-headline-lg">Latest Videos</h2>
                <a href="https://www.youtube.com/@stotradhwani" target="_blank" rel="noopener noreferrer" className="text-secondary-fixed hover:text-secondary transition-colors font-label-sm flex items-center gap-1">
                  View Channel
                  <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                {/*  Video Card 1 */}
                <a href="https://www.youtube.com/watch?v=1zkJIaaWagM" target="_blank" rel="noopener noreferrer" className="group block">
                  <div className="relative rounded-xl overflow-hidden mb-3 sacred-glow">
                    <img className="w-full aspect-video object-cover" alt="DEVI NARAYANEEYAM - DASAKAM 41 thumbnail" src="https://img.youtube.com/vi/1zkJIaaWagM/maxresdefault.jpg" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                      <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-secondary transform group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[12px] px-2 py-0.5 rounded">5:18</div>
                  </div>
                  <h4 className="font-body-md font-semibold group-hover:text-secondary transition-colors">DEVI NARAYANEEYAM - DASAKAM 41</h4>
                </a>
                {/*  Video Card 2 */}
                <a href="https://www.youtube.com/watch?v=HXDMCRkAEIw" target="_blank" rel="noopener noreferrer" className="group block">
                  <div className="relative rounded-xl overflow-hidden mb-3 sacred-glow">
                    <img className="w-full aspect-video object-cover" alt="DEVI NARAYANEEYAM - DASAKAM 40 thumbnail" src="https://img.youtube.com/vi/HXDMCRkAEIw/maxresdefault.jpg" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                      <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-secondary transform group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[12px] px-2 py-0.5 rounded">3:12</div>
                  </div>
                  <h4 className="font-body-md font-semibold group-hover:text-secondary transition-colors">DEVI NARAYANEEYAM - DASAKAM 40</h4>
                </a>
                {/*  Video Card 3 */}
                <a href="https://www.youtube.com/watch?v=s5HZ4bJA4y4" target="_blank" rel="noopener noreferrer" className="group block">
                  <div className="relative rounded-xl overflow-hidden mb-3 sacred-glow">
                    <img className="w-full aspect-video object-cover" alt="DEVI NARAYANEEYAM - DASAKAM 39 thumbnail" src="https://img.youtube.com/vi/s5HZ4bJA4y4/maxresdefault.jpg" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                      <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-secondary transform group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[12px] px-2 py-0.5 rounded">3:37</div>
                  </div>
                  <h4 className="font-body-md font-semibold group-hover:text-secondary transition-colors">DEVI NARAYANEEYAM - DASAKAM 39</h4>
                </a>
              </div>
            </div>
{/*  Announcements Section (4 columns)  */}
<div className="lg:col-span-4">
<div className="flex justify-between items-center mb-stack-md">
<h2 className="font-headline-lg text-headline-lg">Announcements</h2>
</div>
<div className="space-y-4">
{/*  Announcement Card  */}
<div className="p-4 bg-surface-container-high rounded-xl border-l-4 border-secondary sacred-glow">
<div className="flex gap-4">
<span className="material-symbols-outlined text-secondary">calendar_month</span>
<div>
<h4 className="font-body-md font-bold text-on-background">New Batch: Vishnu Sahasranamam</h4>
<p className="text-body-md text-on-surface-variant text-sm mt-1">Starts on 15 June 2024 | Saturdays 7:00 PM IST</p>
</div>
</div>
</div>
<div className="p-4 bg-surface-container-high rounded-xl border-l-4 border-secondary/50 sacred-glow">
<div className="flex gap-4">
<span className="material-symbols-outlined text-secondary">campaign</span>
<div>
<h4 className="font-body-md font-bold text-on-background">Hanuman Chalisa Parayanam</h4>
<p className="text-body-md text-on-surface-variant text-sm mt-1">Every Tuesday | 6:30 AM IST (Group Chanting)</p>
</div>
</div>
</div>
<div className="p-4 bg-surface-container-high rounded-xl border-l-4 border-secondary/20 sacred-glow">
<div className="flex gap-4">
<span className="material-symbols-outlined text-secondary">group_work</span>
<div>
<h4 className="font-body-md font-bold text-on-background">Monthly Spiritual Get-together</h4>
<p className="text-body-md text-on-surface-variant text-sm mt-1">23 June 2024 | 4:00 PM IST | Chennai</p>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  About Section  */}
<section className="py-section-padding bg-surface-container-low">
<div className="max-w-container-max mx-auto px-gutter">
<div className="flex flex-col md:flex-row gap-stack-lg items-center">
<div className="md:w-1/2">
<h2 className="font-headline-lg text-headline-lg mb-6 uppercase tracking-wider">About Stotra Dhwani</h2>
<p className="font-body-lg text-body-lg text-on-surface-variant mb-6 leading-relaxed">
                        Stotra Dhwani is a dedicated platform for learning and preserving the rich tradition of Sanskrit and Tamil stotras. Through simple, structured teaching and regular chanting, we aim to connect hearts with divinity and dharma.
                    </p>
<p className="font-body-md text-body-md text-on-surface-variant mb-8 opacity-80">
                        Our journey began with a vision to make complex traditional verses accessible to the modern generation without losing their original essence and spiritual vibration.
                    </p>
<Link className="inline-block bg-inverse-surface text-on-primary px-8 py-3 rounded-full font-label-sm uppercase tracking-widest hover:bg-on-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed" href="/about">
                        Know More About Us
                    </Link>
</div>
<div className="md:w-1/2 relative">
<div className="rounded-2xl overflow-hidden sacred-glow border-8 border-white">
<img className="w-full aspect-[4/3] object-cover" data-alt="A soulful group learning session in a sun-drenched traditional hall with wooden columns and warm earthen flooring. A teacher in traditional attire is guiding students in shloka recitation. The lighting is golden and soft, capturing the peaceful intellectual clarity and professional yet sacred atmosphere of the learning environment." src="/images/aboutus_hero.png" />
</div>
</div>
</div>
</div>
</section>
{/*  Testimonials  */}
<section className="py-section-padding bg-background">
<div className="max-w-container-max mx-auto px-gutter">
<div className="text-center mb-stack-lg">
<h2 className="font-headline-lg text-headline-lg uppercase tracking-widest">What Our Students Say</h2>
<div className="w-16 h-1 bg-secondary mx-auto mt-4"></div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
{/*  Testimonial 1  */}
<div className="bg-surface-container-high p-stack-md rounded-2xl relative sacred-glow">
<span className="material-symbols-outlined text-secondary opacity-20 text-4xl md:text-6xl absolute top-4 left-4">format_quote</span>
<div className="relative z-10 pt-8">
<p className="font-body-lg italic text-on-surface mb-6 leading-relaxed">
                            &quot;The classes are so well structured. I can now chant with meaning and devotion. It has brought a sense of peace to my daily morning routine that I never thought possible.&quot;
                        </p>
<div className="flex items-center justify-between">
<div>
<h4 className="font-bold text-on-background text-base md:text-lg">- Lakshmi, Chennai</h4>
<div className="flex text-secondary-fixed-dim mt-1">
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
</div>
</div>
</div>
</div>
</div>
{/*  Testimonial 2  */}
<div className="bg-surface-container-high p-stack-md rounded-2xl relative sacred-glow">
<span className="material-symbols-outlined text-secondary opacity-20 text-4xl md:text-6xl absolute top-4 left-4">format_quote</span>
<div className="relative z-10 pt-8">
<p className="font-body-lg italic text-on-surface mb-6 leading-relaxed">
                            &quot;My kids love the shloka sessions. It has improved their memory and confidence. The way the teacher explains the stories behind each shloka makes it very engaging.&quot;
                        </p>
<div className="flex items-center justify-between">
<div>
<h4 className="font-bold text-on-background text-base md:text-lg">- Ramesh, Bengaluru</h4>
<div className="flex text-secondary-fixed-dim mt-1">
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  Call to Action  */}
<section className="py-section-padding bg-inverse-surface text-on-primary">
<div className="max-w-container-max mx-auto px-gutter">
<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-stack-md">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-secondary-fixed text-3xl md:text-4xl shrink-0">notifications_active</span>
<div>
<h3 className="font-headline-md uppercase tracking-wider">Join Our Community</h3>
<p className="opacity-80 text-sm md:text-base">Get updates on new classes, parayanams and spiritual events.</p>
</div>
</div>
<div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
<span className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 rounded-full px-6 py-3 text-white/60 text-sm select-none">
                            Email updates — Coming Soon
                        </span>
<a
                            href="https://wa.me/919876543210"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#25D366] text-white px-6 py-3 rounded-full font-label-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
<svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.744-2.834-2.512-2.91-2.625-.088-.113-.708-.941-.708-1.792s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.548-.68.116-.173.231-.144.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"></path></svg>
                            JOIN WHATSAPP GROUP
                        </a>
</div>
</div>
</div>
</section>

    </>
  );
}