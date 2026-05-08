export type Dasakam = {
  number: number;
  title: string;
  summary: string;
  detail: string;
  focusPoints: string[];
  videoLabel: string;
  duration: string;
  pdfName: string;
  translationExcerpt: string;
  verseHeading: string;
};

const titleSeeds = [
  "Bhagavat-Swarupa",
  "Divine Excellence",
  "Bhakti-Mahima",
  "Vaikuntha-Varnana",
  "Creation of the Universe",
  "Primary Creation",
  "The Story of Daksha",
  "The Devotion of Dhruva",
  "Prahlada's Steadfastness",
  "The Path of Knowledge",
  "The Churning of the Ocean",
  "Vamana Avatar",
  "Bali Episode",
  "Amrita Episode",
  "The Lord's Grace",
  "Krishna Jananam",
  "Krishna Bala Leela",
  "Govardhana Glory",
  "Rasa Bhava",
  "Closing Devotion",
] as const;

const summarySeeds = [
  "Description of the glorious form of the Supreme Lord and the path of intense devotion.",
  "Comparing the path of Bhakti with Jnana and Karma while emphasising the supremacy of devotion.",
  "Glory of devotion and the qualifications of a true devotee in attaining the Lord.",
  "A vivid description of Vaikuntha, the abode of Narayana, and the bliss of His presence.",
  "Meditation on cosmic creation and the Lord's sustaining intelligence behind it.",
  "A narrative passage exploring the emergence of beings, order, and dharma.",
  "A reflective retelling of a puranic episode with moral and devotional depth.",
  "A chapter focused on perseverance, surrender, and steadfast remembrance.",
  "A protective and faith-filled section centred on unwavering devotion.",
  "Contemplation on knowledge, humility, and the limits of intellectual attainment.",
  "A dynamic section linking divine intervention with the restoration of balance.",
  "An avatar-focused chapter revealing humility, mystery, and divine play.",
  "A dramatic section on surrender, kingship, and the testing of ego.",
  "A chapter rich with symbolic meaning around nectar, struggle, and grace.",
  "A concise meditation on the Lord's compassion for sincere seekers.",
  "A joyful chapter anticipating the sweetness of Krishna's earthly presence.",
  "A lyrical section celebrating childhood leelas and tender bhakti.",
  "A chapter on protection, trust, and the upliftment of devotees.",
  "A devotional section filled with rasa, music, and intimacy with the Divine.",
  "A concluding tone of gratitude, longing, and total surrender.",
];

const durationSeeds = ["12:45", "14:10", "15:30", "17:05", "18:20", "20:15"];

const specialDetails: Record<number, Partial<Dasakam>> = {
  1: {
    title: "Bhagavat-Swarupa",
    detail:
      "This opening dasakam establishes the Lord as the supreme Brahman while still remaining deeply accessible to the devotee through form, grace, and loving remembrance.",
    focusPoints: [
      "Nirguna and Saguna aspects of the Divine",
      "Bhakti as a direct path to intimacy with the Lord",
    ],
    translationExcerpt:
      "That Brahman of concentrated bliss and knowledge shines directly for devotees through the sacred presence of Guruvayurappan.",
  },
  2: {
    title: "Divine Excellence",
    detail:
      "Dasakam 2 contrasts dry intellectual approaches with the warmth and immediacy of devotion, returning again to loving remembrance as the safest path.",
  },
  3: {
    title: "Bhakti-Mahima",
    detail:
      "This chapter celebrates the greatness of bhakti and the inner qualifications that make devotional practice fruitful and transformative.",
  },
  4: {
    title: "Vaikuntha-Varnana",
    detail:
      "Dasakam 4 offers a luminous description of Vaikuntha, drawing the mind toward the beauty of the Lord's abode and the peace of His nearness.",
  },
  38: {
    title: "Prahlada Charitam",
    detail:
      "One of the most beloved devotional sections, this dasakam highlights fearless faith through Prahlada and the protecting compassion of Narasimha.",
    focusPoints: [
      "Steadfast devotion under pressure",
      "Divine protection for the sincere bhakta",
    ],
  },
};

export const totalDasakamCount = 100;

export const narayaneeyamDasakams: Dasakam[] = Array.from(
  { length: totalDasakamCount },
  (_, index) => {
    const number = index + 1;
    const title = titleSeeds[index % titleSeeds.length];
    const summary = summarySeeds[index % summarySeeds.length];
    const duration = durationSeeds[index % durationSeeds.length];
    const defaults: Dasakam = {
      number,
      title,
      summary,
      detail: `Dasakam ${number} continues the devotional and narrative flow of Narayaneeyam through a focused meditation on ${summary.charAt(0).toLowerCase()}${summary.slice(1)}`,
      focusPoints: [
        "Pronunciation, pacing, and bhava while chanting",
        "Understanding the devotional intent behind each passage",
      ],
      videoLabel: `Practice Chanting: Dasakam ${number}`,
      duration,
      pdfName: `narayaneeyam-dasakam-${String(number).padStart(3, "0")}.pdf`,
      translationExcerpt:
        "A study-friendly English rendering will be attached here once the curated PDF and translation notes are prepared.",
      verseHeading: `॥ नारायणीयम् - दशकम् ${String(number).padStart(2, "0")} ॥`,
    };

    return { ...defaults, ...specialDetails[number] };
  },
);

export function getDasakam(number: number) {
  return narayaneeyamDasakams.find((dasakam) => dasakam.number === number);
}

export const featuredDasakam = getDasakam(38)!;
