import Link from "next/link";
import Image from "next/image";

export default function Page() {
  return (
    <>
      {/*  Shloka Header/Hero  */}
      
{/*  Hero Section  */}
<section className="hero-gradient relative pt-stack-lg pb-section-padding text-on-primary text-center">
<div className="max-w-container-max mx-auto px-gutter pt-20">
<div className="inline-block mb-4 px-4 py-1 border border-secondary-fixed rounded-full text-secondary-fixed font-label-sm uppercase tracking-widest">
                    Shloka Library
                </div>
<h1 className="font-display-xl text-display-xl mb-6">Vishnu Sahasranamam</h1>
<p className="max-w-2xl mx-auto font-body-lg text-body-lg opacity-90">
                    The thousand names of Lord Vishnu, a profound hymn that bestows peace, prosperity, and spiritual liberation. Chanting these names purifies the mind and aligns one with the cosmic rhythm.
                </p>
</div>
</section>
{/*  Video & Controls Section  */}
<section className="max-w-container-max mx-auto px-gutter -mt-20 relative z-10">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-stack-lg">
{/*  Main Video Area  */}
<div className="lg:col-span-8">
<div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-xl border border-outline-variant p-4">
<div className="aspect-video w-full relative group bg-inverse-surface rounded-lg overflow-hidden">
<img alt="Video Placeholder" className="w-full h-full object-cover opacity-60" data-alt="A serene, high-definition cinematic still capturing the glowing ambiance of a traditional temple altar during evening prayer. Warm flickering oil lamps illuminate a golden idol of Vishnu, surrounded by fresh lotus flowers and incense smoke. The atmosphere is deeply spiritual and peaceful, with soft golden and lilac light casting gentle shadows across the sacred space." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaqUQdw7817MuMvQ-4GtnJIGhLhBwjk1d8MzmuDVFiYMbQtHTIz4L-U0C1Po4ruiqh5gy30pIpeeBzeJOzyr0nqnZdBzPljbpRXV1A-dirjuEYMslAO-3TFaceiViWWtkptlF6QLZdFqU8Yu2m3zM0ocWi7mUChiUYSBqnK8F3-PMZRd7-Qj2q-lYv3nqAmg0QcoFLyhyGlTjibdhgocM-gLJdnDzbzSIaSs6RT7BmwyH7OPhdNh-Q5tVLgU0E19-rICyBna-Tpdcc"/>
<div className="absolute inset-0 flex items-center justify-center">
<button className="w-20 h-20 bg-secondary-fixed rounded-full flex items-center justify-center text-on-secondary-fixed hover:scale-110 transition-transform shadow-lg group">
<span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "\'FILL\' 1" }}>play_arrow</span>
</button>
</div>
<div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-black/40 backdrop-blur-md p-4 rounded-lg">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-on-primary">volume_up</span>
<div className="h-1 w-32 bg-white/30 rounded-full overflow-hidden">
<div className="h-full w-3/4 bg-secondary-fixed"></div>
</div>
</div>
<span className="text-on-primary font-label-sm">45:12 / 1:12:00</span>
</div>
</div>
</div>
<div className="mt-stack-md bg-surface-container-low p-stack-md rounded-xl border border-outline-variant">
<h2 className="font-headline-md text-headline-md mb-4 text-primary">About this Stotra</h2>
<div className="space-y-4 font-body-md text-on-surface-variant">
<p>
                                The Vishnu Sahasranamam is found in the Anushasana Parva of the Mahabharata. It was taught by Bhishma Pitamaha to Yudhisthira on the battlefield of Kurukshetra. It consists of 1,000 names of Lord Vishnu, each carrying deep philosophical and spiritual meanings.
                            </p>
<p>
                                Regular chanting or listening to these names is said to reduce stress, improve concentration, and cultivate a sense of gratitude and devotion. It is considered one of the most sacred and powerful mantras in the Vedic tradition.
                            </p>
</div>
</div>
</div>
{/*  Sidebar Actions  */}
<div className="lg:col-span-4 space-y-stack-md">
{/*  Action Cards  */}
<div className="bg-surface-container-highest p-stack-md rounded-xl shadow-sm border border-outline-variant">
<h3 className="font-label-sm text-primary uppercase tracking-widest mb-stack-sm">Study Resources</h3>
<div className="space-y-3">
<button className="w-full flex items-center justify-between p-4 bg-secondary-fixed text-on-secondary-fixed rounded-lg font-label-sm hover:brightness-105 transition-all group shadow-sm">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined">menu_book</span>
<span>VIEW PDF LYRICS</span>
</div>
<span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">open_in_new</span>
</button>
<button className="w-full flex items-center justify-between p-4 border-2 border-secondary text-secondary rounded-lg font-label-sm hover:bg-secondary/10 transition-all group">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined">download</span>
<span>DOWNLOAD PDF</span>
</div>
<span className="material-symbols-outlined">file_download</span>
</button>
</div>
</div>
{/*  Details Bento  */}
<div className="bg-white p-stack-md rounded-xl shadow-sm border border-lilac-subtle space-y-6" style={{ borderColor: "#eddeee" }}>
<div className="flex items-center gap-4 p-3 bg-surface-container rounded-lg">
<div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined">person</span>
</div>
<div>
<p className="text-[12px] uppercase font-bold text-outline">Deity</p>
<p className="font-headline-md text-[18px]">Maha Vishnu</p>
</div>
</div>
<div className="flex items-center gap-4 p-3 bg-surface-container rounded-lg">
<div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined">translate</span>
</div>
<div>
<p className="text-[12px] uppercase font-bold text-outline">Language</p>
<p className="font-headline-md text-[18px]">Sanskrit</p>
</div>
</div>
<div className="flex items-center gap-4 p-3 bg-surface-container rounded-lg">
<div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined">history_edu</span>
</div>
<div>
<p className="text-[12px] uppercase font-bold text-outline">Origin</p>
<p className="font-headline-md text-[18px]">Mahabharata</p>
</div>
</div>
</div>
{/*  Upcoming Class Promo  */}
<div className="bg-inverse-surface p-stack-md rounded-xl text-on-primary">
<div className="flex items-center gap-2 text-secondary-fixed mb-2">
<span className="material-symbols-outlined text-sm">event</span>
<span className="font-label-sm">LIVE SESSION</span>
</div>
<h4 className="font-headline-md text-[20px] mb-2">Mastering Sahasranamam</h4>
<p className="text-sm opacity-80 mb-4">Join our weekend intensive class for correct pronunciation and meaning.</p>
<button className="text-secondary-fixed font-label-sm flex items-center gap-2 hover:underline">
                            RESERVE A SEAT <span className="material-symbols-outlined">arrow_forward</span>
</button>
</div>
</div>
</div>
</section>
{/*  Recommended Shlokas  */}
<section className="section-padding max-w-container-max mx-auto px-gutter">
<div className="flex justify-between items-end mb-stack-lg">
<div>
<h2 className="font-headline-lg text-headline-lg text-primary">Related Shlokas</h2>
<p className="text-on-surface-variant font-body-md">Continue your spiritual journey with these similar recitations</p>
</div>
<a className="text-secondary font-label-sm border-b border-secondary pb-1 hover:text-secondary-container transition-colors" href="#">VIEW ALL SHLOKAS</a>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter">
{/*  Related Item 1  */}
<div className="group bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant hover:shadow-lg transition-all">
<div className="aspect-video relative">
<img alt="Lalita Sahasranamam" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A detailed macro photograph of traditional copper temple bells hanging from an ornate wooden beam, softly blurred in the background are colorful silk garlands and the warm glow of oil lamps. The lighting is low-key and intimate, emphasizing the rich textures and devotional atmosphere of a sacred Indian sanctuary. The color palette features deep copper tones, rich reds, and warm ambers." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpl-CSSIN7R1O2RyqHfsS0I1T6xqbxQnA-PgsogPTW8IBDR6ttNNZC2S7uDYBnGqHWf5-SMKnqq0VoBqH6hoJsS_jFuvC2x18jVjtuglgbtyR12UaRqAXHwUksiEpxAFglzWvfsVP-AJ4r9XQs6GVgq4Bnrdgp03FRR__jMxRl076u35km4IEd1rK4yQwRAQfbVjhAXXwGyHFWjl2f7ZdGBL0zTIkPgvxqRIfbqcF7YYZndbxJgRi9-xx2lmvNJkGB6PsBkAQEbmyH"/>
<div className="absolute bottom-2 right-2 bg-black/60 text-white text-[12px] px-2 py-1 rounded">20:15</div>
</div>
<div className="p-4">
<h5 className="font-headline-md text-[18px] mb-1">Lalita Sahasranamam</h5>
<p className="text-on-surface-variant text-sm">Hymn to Divine Mother</p>
</div>
</div>
{/*  Related Item 2  */}
<div className="group bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant hover:shadow-lg transition-all">
<div className="aspect-video relative">
<img alt="Shiva Mahimna Stotram" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="An artistic digital representation of Lord Shiva's silhouette in deep meditation atop Mount Kailash, surrounded by swirling cosmic mists and a bright crescent moon. The scene is rendered in serene shades of cool indigo and soft lilac, with bright stars illuminating the night sky. The mood is one of infinite silence and primordial power, following a minimalist and elegant spiritual aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2h96rSJHK_zSO1pI_Tx9bP2PlTYwfJ8AlF6A6jSZWAt2FHXz4HlxqPmTFXdODuSHU_9LTHGt7ZrzNaE3s8MwgAIVjVArfqB4QHn4pCEQREgoB12lQMVxo9qzjBptYotrfTNgJ4uG4D5jNuKTLZASAZ4tNlEDUqRX6r_fMsxW1IzdgmxY1TZt9VbCYEHzCiEE6zcXCoEjd1l3kY0Q1MAbLMftCfaU-lWdqWV65MWm3ao8m8o_5zWRizE6loNX7Mh65VRNlNdNxZC6a"/>
<div className="absolute bottom-2 right-2 bg-black/60 text-white text-[12px] px-2 py-1 rounded">15:30</div>
</div>
<div className="p-4">
<h5 className="font-headline-md text-[18px] mb-1">Shiva Mahimna Stotram</h5>
<p className="text-on-surface-variant text-sm">Glory of Lord Shiva</p>
</div>
</div>
{/*  Related Item 3  */}
<div className="group bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant hover:shadow-lg transition-all">
<div className="aspect-video relative">
<img alt="Aditya Hridaya" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A breathtaking sunrise scene over a calm river where a figure is offering water (Arghya) to the rising sun. The light is a brilliant, warm orange and gold, reflecting perfectly off the rippling water surface. The composition is clean and focused, capturing a moment of deep reverence and morning ritual. The palette is dominated by golden yellows and soft peaches against a clearing sky." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJE_OLQHfob18mvjZqGfVMlzx0PvvEa428aeNeCDHvH3C4C_gGebGOpnsgZ7Jis8dX1JHNJ-jZpZGZTZRj_dx0K8dS3qleMhLChudKNonmG6KcljLjjEVpPrTBs4cFuPrRXLpF0n0AIpeIpv4KUwtJFyEwPD87K2yG9b8bBuOMu2LJ4kGheucwE2oM4zKoTZHhPltPX_aWv8ChXR6nNuMYQt4bUhD1iscAxD2p_AwmZTQ4bfFi-en5XVKnGhKTQak2rp3tYDJTOPZ9"/>
<div className="absolute bottom-2 right-2 bg-black/60 text-white text-[12px] px-2 py-1 rounded">12:45</div>
</div>
<div className="p-4">
<h5 className="font-headline-md text-[18px] mb-1">Aditya Hridayam</h5>
<p className="text-on-surface-variant text-sm">Sun Salutation Hymn</p>
</div>
</div>
{/*  Related Item 4  */}
<div className="group bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant hover:shadow-lg transition-all">
<div className="aspect-video relative">
<img alt="Hanuman Chalisa" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A close-up artistic rendering of a saffron-colored flag with the symbol of Om waving against a clear, bright blue morning sky. The sunlight filters through the fabric, giving it a translucent, ethereal glow. The image is vibrant yet simple, representing strength and devotion. The color scheme is a stark contrast between bright orange and deep azure." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCqBKeBG3hygbgmTzJj-wVT7A4i7tmQzEm5Pt-RkdQhQ8X68jZoxGqMf4Q6elwafCMm699YoIozkFlalaXJ9ApM8wg0vd4UUZcKzohzEA65I8TqEU73dUQnj3q_zot__uSy7aDCGf6ui38rBZUba_UARDXW_76KdJOzjQ5uFPHmLkCKVvP29Og6ZeE7Tivmnkj5ZrVh8v_q9yromgqQ-2bWvkhAbpnLBqVbwdzFCvYbQ10nhzF38DNL643tTNjdnfBBeqiMp_GJN4R"/>
<div className="absolute bottom-2 right-2 bg-black/60 text-white text-[12px] px-2 py-1 rounded">08:20</div>
</div>
<div className="p-4">
<h5 className="font-headline-md text-[18px] mb-1">Hanuman Chalisa</h5>
<p className="text-on-surface-variant text-sm">Forty Verses for Hanuman</p>
</div>
</div>
</div>
</section>

    </>
  );
}