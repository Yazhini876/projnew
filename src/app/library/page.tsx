import Link from "next/link";
import Image from "next/image";

export default function Page() {
  return (
    <>
      {/*  Hero Section  */}
      
<main className="min-h-screen">
{/*  Hero Search Section  */}
<section className="relative bg-inverse-surface py-section-padding overflow-hidden">
<div className="absolute inset-0 opacity-10">
<img alt="Sacred Sanskrit Script" className="w-full h-full object-cover" data-alt="A macro photograph of ancient Sanskrit calligraphy inscribed on weathered parchment with intricate decorative borders. The lighting is low and warm, creating a mystical atmosphere with soft shadows highlighting the textures of the paper. This background pattern is presented in a muted, desaturated color scheme to ensure the text on top remains perfectly legible while conveying historical depth and spiritual reverence." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1wgIs5qLdJcFthb0ylEESZC0RQiYn5BtzR70p7jo_Yw1ei3FR1DJtQbcbI6Y_9AjwV6_9s5H82DExRf46y0Xx76IUiMaWEcW4qWF4t5ooI-LNjgxqdx2wDye5zGU4a4Kn0tQkxX2dIWfyqbbOBN0CSgnm5sMVDVsKoXd2owJPQEYRzBkqw20q_Y_YZi5DnAmPDgyl_mFiw7C7QsT5IUltoX1Dwt01BaKEs_YUiAZy7UaXNwmWYD0dSPdai_gW3KAk1JHpG1dYmxQg"/>
</div>
<div className="relative z-10 max-w-container-max mx-auto px-gutter text-center">
<h1 className="font-display-xl text-display-xl text-on-primary mb-stack-sm">Shloka Library</h1>
<p className="font-body-lg text-body-lg text-on-primary opacity-80 mb-stack-lg max-w-2xl mx-auto">
                    Explore our curated collection of ancient hymns, stotrams, and chants. Filter by deity, purpose, or difficulty.
                </p>
<div className="max-w-xl mx-auto relative group">
<input className="w-full bg-surface-container-lowest border-none rounded-full py-4 px-12 text-on-surface shadow-xl focus:ring-2 focus:ring-secondary-fixed transition-all" placeholder="Search for a Shloka or Stotram..." type="text"/>
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
<button className="absolute right-2 top-1/2 -translate-y-1/2 bg-secondary text-on-secondary px-6 py-2 rounded-full font-label-sm hover:brightness-110 transition-all">
                        Search
                    </button>
</div>
</div>
</section>
{/*  Filters & Category Navigation  */}
<section className="bg-surface-container-low py-stack-md">
<div className="max-w-container-max mx-auto px-gutter flex flex-wrap gap-stack-sm justify-center">
<button className="px-6 py-2 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm shadow-sm">All</button>
<button className="px-6 py-2 rounded-full bg-surface-container-highest text-on-surface-variant font-label-sm hover:bg-secondary-container transition-colors">Popular</button>
<button className="px-6 py-2 rounded-full bg-surface-container-highest text-on-surface-variant font-label-sm hover:bg-secondary-container transition-colors">Deities</button>
<button className="px-6 py-2 rounded-full bg-surface-container-highest text-on-surface-variant font-label-sm hover:bg-secondary-container transition-colors">Festivals</button>
<button className="px-6 py-2 rounded-full bg-surface-container-highest text-on-surface-variant font-label-sm hover:bg-secondary-container transition-colors">For Beginners</button>
</div>
</section>
{/*  Shloka Grid Content  */}
<section className="py-section-padding bg-background">
<div className="max-w-container-max mx-auto px-gutter">
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-stack-lg">
{/*  Vishnu Sahasranamam  */}
<article className="bg-surface-container-lowest rounded-xl border border-lilac-subtle overflow-hidden sacred-glow group transition-transform hover:-translate-y-2">
<div className="h-48 overflow-hidden relative">
<img alt="Vishnu Sahasranamam" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="A divine and serene depiction of Lord Vishnu resting on the cosmic serpent Shesha amidst a celestial ocean of milk. The art style is traditional Indian with vibrant golds, royal blues, and warm oranges. Soft ethereal light radiates from the center, creating a peaceful and transcendent atmosphere suitable for a sacred study application. The image feels deep, layered, and rich in spiritual symbolism." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAv5GjswhvieUEw4S1wQYbQibBgy5Z8NNXx2atPiGOAlpHJHLjEpNbmudOJtMUbbJEDbdFVTpdK3K_3gGUC0Mg1RTE3FokGIMbD6BzDsESr_D6wlLLdrsYMiL_VvLJX7hhXajHHz5HkcDMvw9Jg2M5CtbdYYWSuGFlm5Frmom8Knl3mK5TlpCwcrfAORd7GL_9a9-b8CGUw6xZ3ds_pIhOkFMKNRdygtmSjxfM_jyfqW18V26EUXbeMUNjs9nc2jbTzbWrdlxEupAiv"/>
<div className="absolute top-4 right-4 bg-secondary-container px-3 py-1 rounded-full text-[12px] font-bold text-on-secondary-container uppercase">Popular</div>
</div>
<div className="p-stack-md">
<h3 className="font-headline-md text-headline-md text-on-surface mb-2">Vishnu Sahasranamam</h3>
<p className="text-on-surface-variant line-clamp-3 mb-6">
                                The "Thousand Names of Vishnu," a list of 1,000 names for Vishnu, one of the main forms of God in Hinduism and the supreme God for Vaishnavas.
                            </p>
<div className="flex items-center justify-between border-t border-lilac-subtle pt-4">
<span className="flex items-center gap-1 text-label-sm text-outline">
<span className="material-symbols-outlined text-[18px]">schedule</span> 15 mins
                                </span>
<Link className="inline-flex items-center gap-2 font-label-sm text-secondary hover:text-on-secondary-container transition-colors" href="/library/vishnu-sahasranamam">
                                    LEARN MORE <span className="material-symbols-outlined">arrow_forward</span>
</Link>
</div>
</div>
</article>
{/*  Narayaneeyam  */}
<article className="bg-surface-container-lowest rounded-xl border border-lilac-subtle overflow-hidden sacred-glow group transition-transform hover:-translate-y-2">
<div className="h-48 overflow-hidden relative">
<img alt="Narayaneeyam" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="A serene and atmospheric image of a traditional South Indian temple interior at dawn." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfpNX2-VCRVjJE8AY7-XTZXeklF75YlHv1_VEAyD8yCSt5vcXgvQtFzMmHTvbxHjupZxK0BWAyWkX7zB_R36QCnyePcxpvYyQwxGpSxsY-neZ5WLAQ50JhVzh4TX6xXh_PhZwDBVlLCYv9YqNEcoDCNytMK4OBhS0QZWnRNpI5Qmf1xQB_aFqJJqPSlB8i06VRNpf8dGI4Jvi1q6z9tMZtI910sqm9-utzAajTtx0dzUkdIpUeTDAWRGrJOCzl_41B6wDRI5eBc07n"/>
<div className="absolute top-4 right-4 bg-secondary-container px-3 py-1 rounded-full text-[12px] font-bold text-on-secondary-container uppercase">100 Dasakams</div>
</div>
<div className="p-stack-md">
<h3 className="font-headline-md text-headline-md text-on-surface mb-2">Narayaneeyam</h3>
<p className="text-on-surface-variant line-clamp-3 mb-6">
                                A masterly summary of Srimad Bhagavatam composed by Melpathur Narayana Bhattathiri. It consists of verses describing the glory of Lord Guruvayurappan.
                            </p>
<div className="flex items-center justify-between border-t border-lilac-subtle pt-4">
<span className="flex items-center gap-1 text-label-sm text-outline">
<span className="material-symbols-outlined text-[18px]">menu_book</span> 100 Chapters
                                </span>
<Link className="inline-flex items-center gap-2 font-label-sm text-secondary hover:text-on-secondary-container transition-colors" href="/library/narayaneeyam">
                                    LEARN MORE <span className="material-symbols-outlined">arrow_forward</span>
</Link>
</div>
</div>
</article>
{/*  Lalitha Sahasranamam  */}
<article className="bg-surface-container-lowest rounded-xl border border-lilac-subtle overflow-hidden sacred-glow group transition-transform hover:-translate-y-2">
<div className="h-48 overflow-hidden relative">
<img alt="Lalitha Sahasranamam" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="A radiant and empowering illustration of Goddess Lalitha Tripurasundari seated on a golden throne, surrounded by blooming lotus flowers. The palette is dominated by rich crimson reds, auspicious golds, and deep emerald greens. The lighting is dramatic and centered on the Goddess, evoking a sense of divine power and maternal grace. The overall aesthetic is clean yet intricately detailed, mirroring high-end devotional art." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkNptTTsG7qF8YsbtpttXN_lp3Jdt4p3hJwLFQqrMg_diLLO8JqoeYX53Dt4apNYd3Wdfusi9JNP5zj0MEfily5qxOf9QV07IuIxraztV1fQemZpDluj0IX_OMh33NJFz2aVsvrkJefNIjj1szGA6eQtDOw2J6-KDntD1H5REZEQvgUXLkMnhBcd0I5oJiPycAs7y-X1AnrZiWmJNQa7ctjrkhXLvdNtr6HnmJmeE-aM_3oWLL4GUSfXI-InON09mCYO7mFUJnRM12"/>
</div>
<div className="p-stack-md">
<h3 className="font-headline-md text-headline-md text-on-surface mb-2">Lalitha Sahasranamam</h3>
<p className="text-on-surface-variant line-clamp-3 mb-6">
                                A sacred text from Brahmanda Purana which lists the thousand names of the Hindu mother goddess Lalitha. It is a principal text in the worship of the Goddess.
                            </p>
<div className="flex items-center justify-between border-t border-lilac-subtle pt-4">
<span className="flex items-center gap-1 text-label-sm text-outline">
<span className="material-symbols-outlined text-[18px]">menu_book</span> 1,000 Names
                                </span>
<a className="inline-flex items-center gap-2 font-label-sm text-secondary hover:text-on-secondary-container transition-colors" href="#">
                                    LEARN MORE <span className="material-symbols-outlined">arrow_forward</span>
</a>
</div>
</div>
</article>
{/*  Shiva Mahimna Stotram  */}
<article className="bg-surface-container-lowest rounded-xl border border-lilac-subtle overflow-hidden sacred-glow group transition-transform hover:-translate-y-2">
<div className="h-48 overflow-hidden relative">
<img alt="Shiva Mahimna Stotram" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="A majestic mountain landscape of the Himalayas under a starry night sky, symbolizing the abode of Lord Shiva. A subtle silhouette of a Trishula is visible in the moonlight. The color palette consists of cool indigo blues, silver grays, and pure whites. The atmosphere is quiet, meditative, and vast, reflecting the infinite nature of Shiva as described in the Mahimna Stotram." src="https://lh3.googleusercontent.com/aida-public/AB6AXuANm2Zq2EuxTqyMVlLgxjoSM2n8lT538eSY_4WoD1wUwwL0QBHqqb34NxvMWpyp3yPb0FM1RwxyC8RZgpvBhyECNPSZ7vGPsRq2gfVVKOncloBikCn5C_udS7um6tSH8s8QAwEpaVLeAEiuutucydd16pDT7Iy90tS1n_MeXMUfFYYcXJJ4rYocQOfmW_a6nQk6T4WqHfyHe67WIw2HflB9eOOaXq6wlK9rwsoP5OPbiAjiHnewL7_iSDoFVejE5LREfJqZGNktNp_d"/>
</div>
<div className="p-stack-md">
<h3 className="font-headline-md text-headline-md text-on-surface mb-2">Shiva Mahimna Stotram</h3>
<p className="text-on-surface-variant line-clamp-3 mb-6">
                                A Sanskrit hymn in praise of Shiva, written by Gandharva Pushpadanta. It beautifully articulates the greatness and supremacy of Lord Shiva.
                            </p>
<div className="flex items-center justify-between border-t border-lilac-subtle pt-4">
<span className="flex items-center gap-1 text-label-sm text-outline">
<span className="material-symbols-outlined text-[18px]">verified</span> Sanskrit/Tamil
                                </span>
<a className="inline-flex items-center gap-2 font-label-sm text-secondary hover:text-on-secondary-container transition-colors" href="#">
                                    LEARN MORE <span className="material-symbols-outlined">arrow_forward</span>
</a>
</div>
</div>
</article>
{/*  More Items (Demonstrating Grid)  */}
<article className="bg-surface-container-lowest rounded-xl border border-lilac-subtle overflow-hidden sacred-glow group transition-transform hover:-translate-y-2">
<div className="h-48 overflow-hidden relative">
<img alt="Ganesha Pancharatnam" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="A warm, vibrant close-up of a carved stone Ganesha idol, adorned with fresh orange marigold flowers and sandalwood paste. The background is a soft-focus temple interior with flickering oil lamps creating a golden bokeh effect. The mood is welcoming and celebratory, with a focus on details and textures that feel tangible and auspicious. The lighting is soft and directional, highlighting the peaceful expression of the deity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCul2x60JGrVkG_btnU-9v5Iv1YtQCKPZOCpeRdJvc8Knnnwtg6XI6-J85wZXXyxNtDlLI0RntMLweXYhAlGEAafDe5ZUC61hoblW3KjcUf7g9deNG31P7hxcmz1tqtX9tRfzEQ6lDW7E_uR6YqoKj1Z6dOxjOPnGmj9Gwl8tdFgF8HufLPLNe5zoiCJwq2_xPbk4LPdm9alS97I38B3-4nFuRWE3hX0unehmDimbQgfKn5yZhu-f7Uc_uRaQX9HzGFANVIUcSAeu78"/>
</div>
<div className="p-stack-md">
<h3 className="font-headline-md text-headline-md text-on-surface mb-2">Ganesha Pancharatnam</h3>
<p className="text-on-surface-variant line-clamp-3 mb-6">
                                Composed by Adi Shankara, these five gems are dedicated to Lord Ganesha, the remover of obstacles. A perfect start for beginners.
                            </p>
<div className="flex items-center justify-between border-t border-lilac-subtle pt-4">
<span className="flex items-center gap-1 text-label-sm text-outline">
<span className="material-symbols-outlined text-[18px]">star</span> Beginner
                                </span>
<a className="inline-flex items-center gap-2 font-label-sm text-secondary hover:text-on-secondary-container transition-colors" href="#">
                                    LEARN MORE <span className="material-symbols-outlined">arrow_forward</span>
</a>
</div>
</div>
</article>
{/*  Ashtalakshmi Stotram  */}
<article className="bg-surface-container-lowest rounded-xl border border-lilac-subtle overflow-hidden sacred-glow group transition-transform hover:-translate-y-2">
<div className="h-48 overflow-hidden relative">
<img alt="Ashtalakshmi Stotram" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="An elegant digital painting of the eight forms of Goddess Lakshmi, symbolizing prosperity in all aspects of life. Each form is depicted within a delicate golden mandala petal. The background is a soft pastel pink and gold gradient, giving a sense of abundance and divine feminine energy. The lighting is bright and joyous, typical of a modern light-mode interface while maintaining traditional richness." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmP7-UyzE9FdXKVrzbUPK8PRUv-5UNT-LGjnDS3jlzwAr84joaEDCgzsG5w82CA250z5XymGeECl5hGI9QVQn4SrIFWHfwU85l4z5XQMZwFE9-xVzP3i6yYQIKjCOBnTRUjnhWBm76Yep9_RaxK9mFHLmL6VIRJw2hC7IzGIIer33MhC8KzHCdAKaLFeLdbUtIUUJqOpxD4KW8dyEVlUyq1Gox8cd-hNKDGoYsOg2z8-OwthhnVEOXKR6KPyMTwBYtjfhJS3JPAKFM"/>
</div>
<div className="p-stack-md">
<h3 className="font-headline-md text-headline-md text-on-surface mb-2">Ashtalakshmi Stotram</h3>
<p className="text-on-surface-variant line-clamp-3 mb-6">
                                A series of hymns dedicated to the eight manifestations of Goddess Lakshmi, representing wealth, health, courage, and more.
                            </p>
<div className="flex items-center justify-between border-t border-lilac-subtle pt-4">
<span className="flex items-center gap-1 text-label-sm text-outline">
<span className="material-symbols-outlined text-[18px]">favorite</span> Devotional
                                </span>
<a className="inline-flex items-center gap-2 font-label-sm text-secondary hover:text-on-secondary-container transition-colors" href="#">
                                    LEARN MORE <span className="material-symbols-outlined">arrow_forward</span>
</a>
</div>
</div>
</article>
{/*  Hanuman Chalisa  */}
<article className="bg-surface-container-lowest rounded-xl border border-lilac-subtle overflow-hidden sacred-glow group transition-transform hover:-translate-y-2">
<div className="h-48 overflow-hidden relative">
<img alt="Hanuman Chalisa" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="A powerful and dynamic depiction of Lord Hanuman in a meditative yet strong posture, set against a backdrop of a rising golden sun. The colors are energetic oranges, deep yellows, and earthy browns. The light creates a halo-like effect around the subject, symbolizing strength, devotion, and enlightenment. The style is inspired by modern spiritual murals, combining clarity with deep emotional resonance." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAdxvxxzsNXj28gzq54TBfuVWVl3qLFl2TGnrxInYfToPA54XO-9Unf_Z2lue9bdMfkuJULYQuF4Zb7QSWbJMvcEW33YUcJn6oRFLg4evNrGJeyjbstAIDDKjMY1GSfciBvE4p1zQup1QnQoHJ5Kv1SUD7eIa29epBeEalFs_Xue9GtXBdHaUXYsBOaBU5vG4HyENBo_M0SzbRivdzLxHk-vEI4-4mO_NON9rWj2Bq7HX9QoDR2RBFzAnVJO8c8dPwnXpuKzTjabiT"/>
</div>
<div className="p-stack-md">
<h3 className="font-headline-md text-headline-md text-on-surface mb-2">Hanuman Chalisa</h3>
<p className="text-on-surface-variant line-clamp-3 mb-6">
                                The forty verses of Hanuman, authored by Tulsidas. It is one of the most widely recited hymns for protection and strength.
                            </p>
<div className="flex items-center justify-between border-t border-lilac-subtle pt-4">
<span className="flex items-center gap-1 text-label-sm text-outline">
<span className="material-symbols-outlined text-[18px]">menu_book</span> 40 Verses
                                </span>
<a className="inline-flex items-center gap-2 font-label-sm text-secondary hover:text-on-secondary-container transition-colors" href="#">
                                    LEARN MORE <span className="material-symbols-outlined">arrow_forward</span>
</a>
</div>
</div>
</article>
</div>
<div className="mt-stack-lg flex justify-center">
<button className="flex items-center gap-2 px-8 py-3 bg-primary text-on-primary rounded-full font-label-sm hover:bg-primary-container hover:text-on-primary-container transition-all">
                        Load More Shlokas
                    </button>
</div>
</div>
</section>
{/*  Newsletter / CTA  */}
<section className="bg-surface-container py-section-padding">
<div className="max-w-3xl mx-auto px-gutter text-center">
<span className="material-symbols-outlined text-[48px] text-secondary mb-stack-sm">notifications_active</span>
<h2 className="font-headline-lg text-headline-lg mb-stack-sm">Never miss a recitation</h2>
<p className="text-on-surface-variant mb-stack-md">
                    Join our community to receive weekly shlokas, pronunciation guides, and updates on our upcoming classes and events.
                </p>
<form className="flex flex-col sm:flex-row gap-4">
<input className="flex-1 px-6 py-3 rounded-full bg-surface-container-lowest border border-lilac-subtle focus:ring-2 focus:ring-secondary" placeholder="Enter your email address" type="email"/>
<button className="bg-secondary text-on-secondary px-8 py-3 rounded-full font-label-sm hover:brightness-110 transition-all whitespace-nowrap" type="submit">
                        SUBSCRIBE NOW
                    </button>
</form>
</div>
</section>
</main>
{/*  Footer  */}

    </>
  );
}