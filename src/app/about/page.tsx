import Link from "next/link";
import Image from "next/image";

export default function Page() {
  return (
    <>
      {/*  Hero Section  */}
      
<section className="relative h-[614px] flex items-center justify-center overflow-hidden">
<div className="absolute inset-0 bg-inverse-surface/40 z-10"></div>
<img className="absolute inset-0 w-full h-full object-cover" data-alt="A cinematic, high-resolution photograph of a serene traditional Indian temple courtyard during the golden hour. The soft evening sunlight filters through intricate stone pillars, casting long shadows on the polished marble floor. A subtle, spiritual atmosphere is conveyed through a warm, lilac-tinted color palette. The mood is one of profound peace and ancient wisdom, perfectly aligning with the Sacred Serenity brand identity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkEJ4-iBVrpBemXxcln9HlcpkKawIkaAj6IhdUh34MES0F-lH-xaZalgUfNP5hrfnxSFARcHI4BzuWyUYpAZgbNDde-BAR6aSqVRk2EkkE5QFw4dEkUpjA8JoLwoxUhXEcCyAuLEulFU0_ixGmVgogukqyazgvfNHL-THX15YaV_XS2pSTrK1Is1Sdlc-slhu-7o-rmd8TC909RMtsptWvZ6Bya71xU0cbQtuBeQ271YbJwyv72axI4o1-ppUB7UlS-NT_UJZQZlcP"/>
<div className="relative z-20 text-center px-gutter">
<h1 className="font-display-xl text-display-xl text-on-primary mb-stack-sm text-shadow-sm">Preserving Eternal Echoes</h1>
<p className="font-body-lg text-body-lg text-on-primary max-w-2xl mx-auto opacity-90">Bridging the gap between ancient Sanskrit traditions and modern digital accessibility through the sacred art of Shloka chanting.</p>
</div>
</section>
{/*  Our Story / Heritage Section  */}
<section className="py-section-padding max-w-container-max mx-auto px-gutter grid md:grid-cols-12 gap-stack-lg items-center">
<div className="md:col-span-7 space-y-stack-md">
<div className="space-y-4">
<span className="font-label-sm text-label-sm text-secondary uppercase tracking-[0.2em]">Our Heritage</span>
<h2 className="font-headline-lg text-headline-lg text-on-background gold-flourish inline-block">The Journey of Stotra Dhwani</h2>
</div>
<div className="space-y-6 text-on-surface-variant font-body-lg">
<p>Founded on the belief that every syllable of a Shloka carries a profound vibration, Stotra Dhwani began as a humble initiative to bring the meditative power of Sanskrit chants to local communities.</p>
<p>In an increasingly digital world, we recognized the risk of losing the authentic nuances of Vedic phonetics. Our platform was built to serve as a digital sanctuary—a place where the purity of pronunciation meets the convenience of modern learning technology.</p>
<p>Today, we serve a global community of seekers, helping them experience the transformative power of divine energy through structured learning and regular practice.</p>
</div>
</div>
<div className="md:col-span-5 relative group">
<div className="absolute inset-0 bg-secondary-fixed/10 -rotate-3 rounded-xl transition-transform group-hover:rotate-0"></div>
<img className="relative z-10 w-full aspect-[4/5] object-cover rounded-xl shadow-lg border border-outline-variant/30" data-alt="A soulful, close-up photograph of an ancient Sanskrit manuscript resting on an aged wooden table, illuminated by a soft, warm light from a nearby oil lamp. The scene features a minimalist and reverent aesthetic, with soft lilac shadows and golden highlights. The composition emphasizes the fine texture of the parchment and the graceful curves of the script, evoking a sense of timeless tradition and scholarly devotion in a modern, serene setting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuALWXexxg8BpcsjzfgPQ92q6V4Il9s3kg593y4UTBwauTwu2B6HM-k1oDvitut7eVKvrYMwq2S2KnJZOdP4XCPjPfiC7LCKuPR2AlN4FQ4rJVV4lQWXtYfDev2D3ruKpQctGW099S5JBcTSryRArij10bwjUBlZF1Vrypx-j5_palJeI8Ndhr4910HCIy8IRLSZEZIbGMM6VDVyP8Sa-BzwTbDVCVx5IEh0jiUwJDvURojZZSMqNqtJoL2Gp_xWdIHhJZtOODjnF9Bd"/>
</div>
</section>
{/*  Our Mission & Values (Bento Grid Style)  */}
<section className="py-section-padding bg-surface-container-low">
<div className="max-w-container-max mx-auto px-gutter">
<div className="text-center mb-stack-lg space-y-4">
<h2 className="font-headline-lg text-headline-lg text-on-background">Rooted in Purpose</h2>
<p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto">Our guiding principles ensure that the sacred traditions are taught with integrity and devotion.</p>
</div>
<div className="grid md:grid-cols-3 gap-6">
{/*  Mission Card 1  */}
<div className="bg-surface-container-lowest p-stack-md rounded-xl border border-outline-variant/20 shadow-sm hover:shadow-md transition-shadow">
<div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center mb-6">
<span className="material-symbols-outlined text-primary">auto_stories</span>
</div>
<h3 className="font-headline-md text-headline-md mb-4">Authenticity</h3>
<p className="text-on-surface-variant leading-relaxed">We strictly adhere to the traditional systems of chanting, ensuring that every Shloka is taught with correct Akshara Shuddhi and Swara.</p>
</div>
{/*  Mission Card 2  */}
<div className="bg-surface-container-lowest p-stack-md rounded-xl border border-outline-variant/20 shadow-sm hover:shadow-md transition-shadow">
<div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center mb-6">
<span className="material-symbols-outlined text-secondary">public</span>
</div>
<h3 className="font-headline-md text-headline-md mb-4">Accessibility</h3>
<p className="text-on-surface-variant leading-relaxed">Spirituality has no borders. Our mission is to make the beauty of Sanskrit and Tamil stotras accessible to anyone, anywhere in the world.</p>
</div>
{/*  Mission Card 3  */}
<div className="bg-surface-container-lowest p-stack-md rounded-xl border border-outline-variant/20 shadow-sm hover:shadow-md transition-shadow">
<div className="w-12 h-12 bg-tertiary-fixed rounded-full flex items-center justify-center mb-6">
<span className="material-symbols-outlined text-on-tertiary-fixed-variant">diversity_3</span>
</div>
<h3 className="font-headline-md text-headline-md mb-4">Community</h3>
<p className="text-on-surface-variant leading-relaxed">We foster a supportive global family of learners who share, chant, and grow together in their spiritual journey.</p>
</div>
</div>
</div>
</section>
{/*  Founder's Note Section  */}
<section className="py-section-padding max-w-container-max mx-auto px-gutter">
<div className="bg-inverse-surface text-on-primary rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row">
<div className="md:w-1/3">
<img className="w-full h-full object-cover min-h-[400px]" data-alt="A dignified and serene portrait of a woman in her early 40s wearing a traditional silk saree in a muted lilac color. She is seated in a sun-drenched library filled with old books, with a calm and wise expression. The lighting is soft and flattering, creating a professional yet soulful atmosphere. The image embodies a sense of leadership rooted in tradition and modern clarity, matching the 'Founder's Note' context." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTpUPS5ItMc3S09GfqvUjGnWWEr7d670rNQU_jXFqHwOENLFiIKsiZtC9VJeco31zCADPGEsLIOSM-6bWUMDiKwDSsed3c5h59wRPyxY_dhnUJqptA5xmIM8S-uuexeICrH-OsiHqa_QffLQ8maZtsg2-ClqhS3EyCX80XRZ8EvV1blLWVBiOWKPhq6dgJ4qDh8zlr4l_09BD88WN74CplNi7QB1HJEw1yFZdmxWvutILr9QzwxiWk8EI9sgLpdaBCxYOMWD5nGjOg"/>
</div>
<div className="md:w-2/3 p-stack-lg md:p-[64px] flex flex-col justify-center space-y-6">
<span className="material-symbols-outlined text-secondary-fixed text-4xl">format_quote</span>
<h2 className="font-headline-lg text-headline-lg">A Note from our Founder</h2>
<p className="font-body-lg text-body-lg italic opacity-90 leading-relaxed">
                        &quot;The goal of Stotra Dhwani was never just about teaching verses; it was about reclaiming our internal peace. In the vibration of a single Shloka, there is a path to clarity that the modern world often obscures. I invite you to join us in this journey of resonance and discovery.&quot;
                    </p>
<div>
<p className="font-headline-md text-headline-md text-secondary-fixed">Smt. Meera R.</p>
<p className="font-body-md opacity-70">Founder &amp; Lead Educator</p>
</div>
</div>
</div>
</section>
{/*  Team / Faculty Glimpse  */}
<section className="py-section-padding bg-background">
<div className="max-w-container-max mx-auto px-gutter">
<div className="flex flex-col md:flex-row justify-between items-end mb-stack-lg gap-4">
<div className="max-w-xl">
<span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-2 block">Our Team</span>
<h2 className="font-headline-lg text-headline-lg">Dedicated to Your Growth</h2>
</div>
</div>
<div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
{/*  Faculty Item  */}
<div className="group">
<div className="relative overflow-hidden rounded-2xl mb-4">
<img className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105" data-alt="A headshot of an elderly gentleman with a gentle smile and traditional markings on his forehead, representing a traditional scholar. The background is a soft-focus garden with morning mist. The image style is minimalist and clean, using high-key lighting to emphasize wisdom and approachability, consistent with a sacred, professional educational platform." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuAQdUBZxxdpBAEUzUg6QJO79VtBVThLYY1Vnrv8HRHbxVKmkgPzYvgfC_X204EVHn2uSh_SLIMj16ISYO9rBRvNzI7Cad44ajBBsxzS0QYZM3JCXS1WjOLymbGZS8_RBsfXuI9qQqrEolz4xkwAOHOW2fp5oRGLt5JtFr0OOqhLxX2i6nsJBTPppPju80sPzB5ozAJ3T8LuUa8ADlQgBU4I79cpbW3I-miMVuuathyN4I-AhsYJxziWBIhGb3T91I74Btp5afCwEg"/>
</div>
<h4 className="font-headline-md text-body-lg font-bold">Shri K. Venkatesh</h4>
<p className="text-on-surface-variant font-label-sm uppercase tracking-wider">Vedic Scholar</p>
</div>
{/*  Faculty Item  */}
<div className="group">
<div className="relative overflow-hidden rounded-2xl mb-4">
<img className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105" data-alt="A professional portrait of a woman in a pastel lilac traditional dress, set against a clean, minimal cream wall. She has a bright, welcoming expression. The lighting is natural and even, reflecting the 'Sacred Serenity' brand guidelines of clarity, peace, and professionalism. The composition is centered and balanced." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDE0DoybluKNT9ypauni6l3NcKKPhcKY3WKew7WHXk-Fd52C8rPzQorjam-iqw_31W5yZp_KEOftt2Jakjxa1vesV6YNggeiK1zBK1zSb3jdwA1NhyUMKj3VMUOiKQptnMqTBsTZNRMMrRjNExbkxayJ2AgadW-JuF6hrR5VQeNjG60gVkr5YlflkoRplCGpW5BpJfOozFf_4CZojQisnlAt3MSb04b3y08XD32q2ezxaLjYj7s7EHjMkBEqdS4CcNCO4u-rw8ig57m"/>
</div>
<h4 className="font-headline-md text-body-lg font-bold">Ms. Anjali Nair</h4>
<p className="text-on-surface-variant font-label-sm uppercase tracking-wider">Course Coordinator</p>
</div>
{/*  Faculty Item  */}
<div className="group">
<div className="relative overflow-hidden rounded-2xl mb-4">
<img className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105" data-alt="A portrait of a male educator in a traditional white kurta, looking contemplative and kind. He is standing in a brightly lit corridor with traditional architecture visible in the blur. The color palette emphasizes warm golds and soft creams, conveying a professional yet spiritually grounded identity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpuJA6VN0NpeziwU4mklfyjT7A5MXgXj38vQ_xN90AurS6eQooj8p4EdrUepv6Ko4TBtN_TNaeXwEMXwaiQb-lnfq3CEqsl73KZV_OKUz22COIcbBRN3zKS2H5hLN71B6k91aABak_UBqvwAxHKOFEXhhh86595M759f5pndWVkEBXWn9wLj8b195MAbhVkWW7Rmsnfud1JBucLfhubntkKZiS5UP6HRqLOJ-uZh17I40smM_Xix_5qw7kqC15jvY7x9kJ5Q_v7_oQ"/>
</div>
<h4 className="font-headline-md text-body-lg font-bold">Shri Ramesh B.</h4>
<p className="text-on-surface-variant font-label-sm uppercase tracking-wider">Tamil Parayanam Lead</p>
</div>
{/*  Faculty Item  */}
<div className="group">
<div className="relative overflow-hidden rounded-2xl mb-4">
<img className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105" data-alt="A portrait of a young woman educator with a calm demeanor, wearing a gold-bordered saree. The setting is a minimalist indoor space with a single potted plant, evoking a sense of modern Zen. The overall aesthetic is clean, bright, and focused on transmitting a feeling of serenity and intellectual clarity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw1AIOT-utD5OElD0HXDQ0ULkI68lpAIXa6GKCpIImwmfmBvR8ERCEH5zRgkEuSLFfF2J7N4Z4tbwaBikUHAoJ7UjPASuqxx5ZQ1RPiobnlXqru6f8D6NNqiPScW2PukslXPQB442d51Z4L3g9668ft9eQ-tlXbO6pM3vxpGil_BoAk727YwBDUn3of_H7klHhVmTkIGj44nSRd8zjKGFznq875NJi0b9pPsJEHTfAzsPyteOC29RI9uTf7hvtNO32BlM3e1XP1ua_"/>
</div>
<h4 className="font-headline-md text-body-lg font-bold">Mrs. Shanti S.</h4>
<p className="text-on-surface-variant font-label-sm uppercase tracking-wider">Junior Tutor</p>
</div>
</div>
</div>
</section>
{/*  CTA Section  */}
<section className="py-section-padding bg-surface-container-high">
<div className="max-w-container-max mx-auto px-gutter text-center space-y-stack-md">
<h2 className="font-headline-lg text-headline-lg">Begin Your Spiritual Journey</h2>
<p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">Explore our extensive library of Shlokas or join a live class today to experience the power of sacred vibration.</p>
<div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
<button className="bg-secondary text-on-secondary px-8 py-3 rounded-full font-label-sm shadow-lg hover:brightness-110 transition-all">Browse Library</button>
<button className="border-2 border-secondary text-secondary px-8 py-3 rounded-full font-label-sm hover:bg-secondary/5 transition-all">Join Live Classes</button>
</div>
</div>
</section>


    </>
  );
}