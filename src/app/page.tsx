import Link from "next/link";
import Image from "next/image";

export default function Page() {
  return (
    <>
      {/*  Hero Section  */}
      
<section className="relative min-h-[870px] flex items-center pt-20">
<div className="absolute inset-0 z-0">
<img className="w-full h-full object-cover" data-alt="A serene temple sanctuary during the golden hour with warm sunlight filtering through intricate stone carvings and flickering oil lamps. The scene features a central divine idol draped in rich silk and adorned with fresh floral garlands, creating a hallowed atmosphere of peace and ancient wisdom. The lighting is soft and spiritual, emphasizing a sacred serenity that resonates with traditional Indian culture." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYuuvtLt2e5jSN_owNPUPSwWKc6kwEWsuIouLPK0UsPwm-uQer0UjwXpxC93bM2jbriRodA7USt7CRxaC1Mzy-y0gMTTbWe1Mr-Jw4tH-PbFUmE1W2roAiyULJRGOliqgEwybomnzGESKQUUqUfoyn98oqL2J9NRk4yI_mvnnQoicoNYhVB7g_nC1nExR5huZlKL5lfuy1Oaz0pyv4E3Rhtwlg7gKYQDOcJHl1xytmUj7LaubACjbXw5KO0LjjZ-LvPP9aC39Sjon0" />
<div className="absolute inset-0 hero-gradient"></div>
</div>
<div className="relative z-10 max-w-container-max mx-auto px-gutter w-full">
<div className="max-w-2xl text-on-primary">
<h1 className="font-display-xl text-display-xl mb-stack-sm">Experience the Power of Shlokas</h1>
<p className="font-body-lg text-body-lg mb-stack-lg opacity-90 leading-relaxed">
                    Ancient wisdom. Divine energy. Timeless peace. Join us in learning, chanting, and living the beauty of Sanskrit and Tamil stotras through structured digital guidance.
                </p>
<div className="flex flex-wrap gap-stack-sm">
<Link className="bg-secondary-fixed text-on-secondary-fixed px-10 py-4 rounded-full font-label-sm hover:brightness-110 transition-all inline-block text-center" href="/library">
                        LEARN SHLOKAS
</Link>
<button className="border border-secondary-fixed text-secondary-fixed px-10 py-4 rounded-full font-label-sm flex items-center gap-2 hover:bg-secondary-fixed/10 transition-all">
<span className="material-symbols-outlined">play_circle</span>
                        WATCH VIDEOS
                    </button>
</div>
</div>
</div>
</section>
{/*  Quick Access / Featured Cards  */}
<section className="py-section-padding bg-background relative z-20 -mt-16">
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
<div className="bg-surface-container-lowest p-stack-md rounded-xl border border-outline-variant sacred-glow group hover:-translate-y-1 transition-transform">
<div className="w-12 h-12 bg-surface-container-highest rounded-full flex items-center justify-center mb-4 text-secondary">
<span className="material-symbols-outlined">smart_display</span>
</div>
<h3 className="font-headline-md text-headline-md mb-2">Video Classes</h3>
<h3 className="font-headline-md text-headline-md mb-2"></h3>
<p className="font-body-md text-on-surface-variant mb-4">Watch high-quality recordings on YouTube.</p>
<span className="text-secondary font-label-sm flex items-center gap-1 group-hover:gap-2 transition-all">Watch <span className="material-symbols-outlined text-[18px]">arrow_forward</span></span>
</div>
{/*  Card 3  */}
<div className="bg-surface-container-lowest p-stack-md rounded-xl border border-outline-variant sacred-glow group hover:-translate-y-1 transition-transform">
<div className="w-12 h-12 bg-surface-container-highest rounded-full flex items-center justify-center mb-4 text-secondary">
<span className="material-symbols-outlined">event</span>
</div>
<h3 className="font-headline-md text-headline-md mb-2">Upcoming Events</h3>
<p className="font-body-md text-on-surface-variant mb-4">Stay updated on classes, parayanams &amp; more.</p>
<span className="text-secondary font-label-sm flex items-center gap-1 group-hover:gap-2 transition-all">View <span className="material-symbols-outlined text-[18px]">arrow_forward</span></span>
</div>
{/*  Card 4  */}
<div className="bg-surface-container-lowest p-stack-md rounded-xl border border-outline-variant sacred-glow group hover:-translate-y-1 transition-transform">
<div className="w-12 h-12 bg-surface-container-highest rounded-full flex items-center justify-center mb-4 text-secondary">
<span className="material-symbols-outlined">group</span>
</div>
<h3 className="font-headline-md text-headline-md mb-2">Parayanam</h3>
<p className="font-body-md text-on-surface-variant mb-4">Join group chanting and sacred recitations.</p>
<span className="text-secondary font-label-sm flex items-center gap-1 group-hover:gap-2 transition-all">Join <span className="material-symbols-outlined text-[18px]">arrow_forward</span></span>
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
<div className="flex flex-col items-center group cursor-pointer">
<div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-outline-variant group-hover:border-secondary transition-colors p-2">
<img className="w-full h-full object-cover rounded-full" data-alt="An ornate artistic depiction of Lord Ganesha, featuring vibrant traditional colors and intricate gold leaf detailing. The background is a soft, sacred mandala pattern in shades of ivory and pale gold, reflecting a serene and auspicious atmosphere suitable for spiritual study. The lighting is diffused and professional, typical of high-end corporate modern spiritual branding." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcAvaMeFj-a0V69pFkFU0DBod2F88h5lsSawzblwiA35DEiqZQPodGW94Ywt13Aua-GC65uE3i0SfP2poSixrHdGOiO_h_O1IzbBFaUS5f1dAcmFi0pkoI74zirjlvzk_92Bs_BqEvtQvhuBP5Ryvf4W9u7hFskDaIvLxZmOsyMDVrcaIteImuRYMZn32ngOQ31nSKgbfapwMsxqev1_CSjQHXBscRgULVbvIt5gFOjvnTZMvH8dXW3-6ShyXFcApD7FjCsVctkRkb" />
</div>
<span className="font-headline-md text-body-md font-semibold group-hover:text-secondary">Ganesha →</span>
</div>
{/*  Repeat Categories  */}
<div className="flex flex-col items-center group cursor-pointer">
<div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-outline-variant group-hover:border-secondary transition-colors p-2">
<img className="w-full h-full object-cover rounded-full" data-alt="A majestic and peaceful portrayal of Lord Shiva in meditation, characterized by cool blue tones and shimmering silver accents. The setting is ethereal, with soft, atmospheric lighting that suggests the Himalayan peaks. The visual style is refined and minimalist, using a clean lilac and ivory palette that emphasizes spiritual clarity and sacred tranquility." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNQ8xIhXI1oZb4EY8B0X01ATsrspeyiEnomi0wFaSDqzD4s7o2oKznr1Is43zLFZqRJLOxOe9ybVkofsd_MblMf6ff-DqZQbpEpiG20olZind4gxObvpqQFRFWf8uRRb-Aw-2f5UZifGmJYglJGEKIEqCeR1HYtZPJWGayujRsDJfnTMViSmCGwZ_UAk9zIQiG7qrtasrvxARv3dZrgB7_3GGXnh6bAJ7e0AKDVd7Up3498q0C3TpdKY09y235i1F-1bYEf9-VDBGc" />
</div>
<span className="font-headline-md text-body-md font-semibold group-hover:text-secondary">Shiva →</span>
</div>
<div className="flex flex-col items-center group cursor-pointer">
<div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-outline-variant group-hover:border-secondary transition-colors p-2">
<img className="w-full h-full object-cover rounded-full" data-alt="A divine representation of Lord Vishnu, radiating calm and preservation. The image features a palette of deep royal blues and radiant golds, with intricate jewelry and traditional iconography. The lighting is warm and heavenly, creating a professional yet deeply soulful atmosphere that bridges ancient tradition with modern aesthetic clarity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1vxZZa39Ys1HyeLd34SP0PkzH4SXe0K6QIwVi3qo3jKnjHKdnZQTP9eG-832y_7eeW5-tw_EfF5GWnmaLkp6IoVZfv2loaADdsy5FX-YmIXeqTEdADSIxGqSBk8ut19LsWqNRq3CyegJ8hkkU8rTZYKdKT8VMgtdfctcH-g02JzbqJvXhGNHQhJiaEOvvNbGxwUUIiviEGSKguFD0i1KxGeKPA1VUyBQuq1AD4Qqh-CXfPLpy3qbe6YuZvS7wIAGwuUVXUBsDxMgb" />
</div>
<span className="font-headline-md text-body-md font-semibold group-hover:text-secondary">Vishnu →</span>
</div>
<div className="flex flex-col items-center group cursor-pointer">
<div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-outline-variant group-hover:border-secondary transition-colors p-2">
<img className="w-full h-full object-cover rounded-full" data-alt="A powerful and nurturing depiction of the Goddess Devi, featuring rich reds and luminous gold details. The background is a soft ivory gradient, symbolizing divine feminine energy. The artistic style is contemporary yet rooted in tradition, with soft shadows and a high-key lighting setup that maintains a clean, minimalist corporate feel." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAniCkuY3GGodZp7h0BXnQzILpjGvSBmdF-y_6ITeX9GN-xSWGByTEOav-kfStrI7POKujtKj5c310Ywww0eAQAi2LliLh3TkQkCd2EKUIeTyKNFChyZv6IS1-58R6cRM2QoVSb-iaf8QyRtk0fV5HWjo36ZcqFDQGEPZsWtuPlPZmRaMDddKN30bdAnwsvxsvCo_0BWMqGvz90rRf9WEq6dACVCWehpIhqEyNld7Kr15DLAx1jFEx-JaKz8ChclcP8cd5uRgpefI8" />
</div>
<span className="font-headline-md text-body-md font-semibold group-hover:text-secondary">Devi →</span>
</div>
<div className="flex flex-col items-center group cursor-pointer">
<div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-outline-variant group-hover:border-secondary transition-colors p-2">
<img className="w-full h-full object-cover rounded-full" data-alt="An illustration of Lord Subramanya, characterized by heroic energy and youthful divinity. The composition uses a vibrant peacock-feather motif and warm orange and gold tones. The lighting is bright and optimistic, set against a clean cream background that aligns perfectly with a sacred and minimalist design system." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOe2oybWjkiTogpV3IGjwHoNb18Pfw2dM1T_tivFfnsL7wugnD_7BGr3YI8lyXAvZJV_0cmS38ReYfe0iGJbLKTqjKL-PUUTFLmRdosxAkS7dxbGo2RQ-6sx0bUKMNxCoDYe615OFOHuc46P1WwONmFJrFjqwrqzTJ2P3wI25ggXgyPgD7Q7furackSm-H2k4_z8hfzf56zSZPr89rO-Cj7NRBczYTkXOdEsS1oxPtujaXrsBFcI4QeK-Mfu1Un3bWfXE_dn-oFx9w" />
</div>
<span className="font-headline-md text-body-md font-semibold group-hover:text-secondary">Subramanya →</span>
</div>
<div className="flex flex-col items-center group cursor-pointer">
<div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-outline-variant group-hover:border-secondary transition-colors p-2">
<img className="w-full h-full object-cover rounded-full" data-alt="A mystical and geometric representation of the Navagraha, the nine celestial planets. The image uses a sophisticated circular mandala layout with deep obsidian and bright gold accents. The lighting is atmospheric, creating a sense of ancient cosmic mystery within a modern, polished digital frame." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsNXGPQd9xRgDbkfs_Jrdz6D0NKX-So8hdVXu3XZEnrKsWp18L6hr2DvbmD8UwfeZ_P1K6fPZtE_dX2e2KmxRF5BWUNKnthRTEAJYzRYjo36zyCS5r8Y6Z2DV64uNutGWhXtPz_4kMeqlk6YX52gks3WNnU_uDX5QYZpBWgQyAaCaEpstrzMdGgHjaB8npLsfL-I-AR1SbbKHM4Oo38309znhyKYCwnaDmvkCJ-HSbwSCUYJUjJh-VLepTQMvuyGwH6r1Ye2GQL22Q" />
</div>
<span className="font-headline-md text-body-md font-semibold group-hover:text-secondary">Navagraha →</span>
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
<a className="text-secondary font-label-sm flex items-center gap-1" href="#">View All →</a>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
{/*  Video Card  */}
<div className="group cursor-pointer">
<div className="relative rounded-xl overflow-hidden mb-3 sacred-glow">
<img className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A cinematic thumbnail image for a spiritual video, showing a serene morning ritual by a river with incense smoke curling beautifully in the early light. The scene is dominated by soft lilac and warm gold tones, creating a peaceful and devotional mood. The focus is sharp on a pair of hands holding a traditional oil lamp, symbolizing enlightenment and sacred practice." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_SZapl-l9A8bz8XexefjNVfsHypFhKFQYHvEwDFlMld1nv01enOcKkP4OPPh4v-iSpgRgc2yTJcOWVWoe2DE7BG8LEzc37BskKMJsJjM340leFx-Ogs_QzzBO5Dtvj8Igch3lZShBwz09kfYKepFoiwqWMrBCqsYOvkidV6gbbyzmnWj2GNLrmcs7XZYUaYGFd6D89z25jjMboXXIwrWW_3SXetfUyjzUyI4zt9olaQcJ9iBCy5E6UO_LzYXs33nvH9kENqtlSuQ9" />
<div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
<div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-secondary">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "\'FILL\' 1" }}>play_arrow</span>
</div>
</div>
<div className="absolute bottom-2 right-2 bg-black/70 text-white text-[12px] px-2 py-0.5 rounded">10:45</div>
</div>
<h4 className="font-body-md font-semibold">Ganesha Pancharatnam</h4>
</div>
<div className="group cursor-pointer">
<div className="relative rounded-xl overflow-hidden mb-3 sacred-glow">
<img className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A meditative landscape thumbnail with a silhouette of a meditator against a deep violet and orange sunset. The image evokes a sense of deep spiritual connection and cosmic peace. The visual style is clean and high-contrast, fitting for a modern spiritual learning platform that emphasizes tranquility and sacred wisdom." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAi0vQq-XcKeY-Vxjd26wZuf3E0NkF25LTyXrta95Wh1Ljkdg4I0wM15lEOYe49OYgOEGpx4rIyMS4LMHUYXfZiZxbzrAfcm2z8Wx-7Pkcildj9euPKnxNn6OM2TswJCLDlDKBX_GvXdqMHMSTQGfH83lQDTyUl8bJ1MTA_p_V-SqI8Q-3M9-0ThnAkP-HR26SP0QyH0p_5uo0F3x9OpJIMjmgBxSoA1vZ7oga7Tzr-Rp8tu2TcDcFm7XgX_F4kGDBiyXHk0TR6wSVV" />
<div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
<div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-secondary">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "\'FILL\' 1" }}>play_arrow</span>
</div>
</div>
<div className="absolute bottom-2 right-2 bg-black/70 text-white text-[12px] px-2 py-0.5 rounded">15:30</div>
</div>
<h4 className="font-body-md font-semibold">Shiva Mahima Stotram</h4>
</div>
<div className="group cursor-pointer">
<div className="relative rounded-xl overflow-hidden mb-3 sacred-glow">
<img className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500" data-alt="An ethereal close-up of vibrant temple offerings, including marigolds and jasmine flowers, bathed in soft golden candlelight. The composition is balanced and elegant, with a soft blur in the background that highlights the sacred textures. The color palette centers on warm gold and ivory, radiating a serene and hallowed energy." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1_1hjOdOW4KszqmR-3lZ83jv4C67PiY9COXEICtFJ7LX7dWUumeVIFFte3djO_fQ_fH9zGzqXBTkF1VESj6uKVgzhYlQbCXT23W9Bb0GM6QEFdbijjZb5S968Q3WCPaUEx-lezr-dB9cSXJsTs0du1PJGTZ1Thac94vXnaJanJdPsXHEkXdDsf1MiFHgrHOUxI-bIxgT4W_7xdlQ5i3n4N0fP3q6TpCVtOWu8thB6GRiwg8B7gyai6Hsc-lGUzmbP6brRwlqze_jR" />
<div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
<div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-secondary">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "\'FILL\' 1" }}>play_arrow</span>
</div>
</div>
<div className="absolute bottom-2 right-2 bg-black/70 text-white text-[12px] px-2 py-0.5 rounded">20:15</div>
</div>
<h4 className="font-body-md font-semibold">Lalitha Sahasranamam</h4>
</div>
</div>
</div>
{/*  Announcements Section (4 columns)  */}
<div className="lg:col-span-4">
<div className="flex justify-between items-center mb-stack-md">
<h2 className="font-headline-lg text-headline-lg">Announcements</h2>
<a className="text-secondary font-label-sm flex items-center gap-1" href="#">View All →</a>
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
<button className="bg-inverse-surface text-on-primary px-8 py-3 rounded-full font-label-sm uppercase tracking-widest hover:bg-on-background transition-colors">
                        Know More About Us
                    </button>
</div>
<div className="md:w-1/2 relative">
<div className="rounded-2xl overflow-hidden sacred-glow border-8 border-white">
<img className="w-full aspect-[4/3] object-cover" data-alt="A soulful group learning session in a sun-drenched traditional hall with wooden columns and warm earthen flooring. A teacher in traditional attire is guiding students in shloka recitation. The lighting is golden and soft, capturing the peaceful intellectual clarity and professional yet sacred atmosphere of the learning environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1PHKKm78P70s209954xAY05Ik3PLIKMOGeK5zxgHU3LX-117fBCJIIn_HXWFHKIiKLauXkqG-hpXOlkBqzznqzroIE1phlM9wma86fCwh7dXA0ddh4KvMZdiSiWTH8XpXqg_b66-r5iU20bNxs5-lpRvBpMaJB7XMCEXEK0iAtk1m1bKCAb64tECC8K3o72M6ShOtnC97SBjOv-0T9ei-6jtOFYlGJ8fxZAYF47rPFb7onMaP3n-bC1iHg3fNZyORo89QlkJelKIj" />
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
<span className="material-symbols-outlined text-secondary opacity-20 text-6xl absolute top-4 left-4">format_quote</span>
<div className="relative z-10 pt-8">
<p className="font-body-lg italic text-on-surface mb-6 leading-relaxed">
                            &quot;The classes are so well structured. I can now chant with meaning and devotion. It has brought a sense of peace to my daily morning routine that I never thought possible.&quot;
                        </p>
<div className="flex items-center justify-between">
<div>
<h4 className="font-bold text-on-background text-lg">- Lakshmi, Chennai</h4>
<div className="flex text-secondary-fixed-dim mt-1">
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "\'FILL\' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "\'FILL\' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "\'FILL\' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "\'FILL\' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "\'FILL\' 1" }}>star</span>
</div>
</div>
</div>
</div>
</div>
{/*  Testimonial 2  */}
<div className="bg-surface-container-high p-stack-md rounded-2xl relative sacred-glow">
<span className="material-symbols-outlined text-secondary opacity-20 text-6xl absolute top-4 left-4">format_quote</span>
<div className="relative z-10 pt-8">
<p className="font-body-lg italic text-on-surface mb-6 leading-relaxed">
                            &quot;My kids love the shloka sessions. It has improved their memory and confidence. The way the teacher explains the stories behind each shloka makes it very engaging.&quot;
                        </p>
<div className="flex items-center justify-between">
<div>
<h4 className="font-bold text-on-background text-lg">- Ramesh, Bengaluru</h4>
<div className="flex text-secondary-fixed-dim mt-1">
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "\'FILL\' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "\'FILL\' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "\'FILL\' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "\'FILL\' 1" }}>star</span>
<span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "\'FILL\' 1" }}>star</span>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  Call to Action  */}
<section className="py-stack-lg bg-inverse-surface text-on-primary">
<div className="max-w-container-max mx-auto px-gutter">
<div className="flex flex-col md:flex-row justify-between items-center gap-stack-md">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-secondary-fixed text-4xl">notifications_active</span>
<div>
<h3 className="font-headline-md uppercase tracking-wider">Join Our Community</h3>
<p className="opacity-80">Get updates on new classes, parayanams and spiritual events.</p>
</div>
</div>
<div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
<input className="bg-white/10 border border-white/20 rounded-full px-6 py-2 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-secondary-fixed" placeholder="Enter your email" type="email" />
<button className="bg-secondary-fixed text-on-secondary-fixed px-8 py-2 rounded-full font-label-sm uppercase hover:bg-secondary-fixed/90 transition-colors">Subscribe</button>
<button className="bg-[#25D366] text-white px-8 py-2 rounded-full font-label-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all">
<svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.744-2.834-2.512-2.91-2.625-.088-.113-.708-.941-.708-1.792s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.548-.68.116-.173.231-.144.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"></path></svg>
                        JOIN WHATSAPP GROUP
                    </button>
</div>
</div>
</div>
</section>

    </>
  );
}