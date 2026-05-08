export type ClassBatch = {
  slug: string;
  title: string;
  description: string;
  schedule: string;
  mode: string;
  focus: string;
  status: "Active" | "Upcoming";
};

export const classBatches: ClassBatch[] = [
  {
    slug: "narayaneeyam-weekly-batch",
    title: "Narayaneeyam Weekly Batch",
    description:
      "A guided chanting and meaning-based batch covering selected dasakams with steady weekly practice.",
    schedule: "Saturdays · 7:00 PM IST",
    mode: "Online via Zoom",
    focus: "Pronunciation, bhava, and structured recitation",
    status: "Active",
  },
  {
    slug: "vishnu-sahasranamam-foundation",
    title: "Vishnu Sahasranamam Foundation",
    description:
      "A beginner-friendly batch focused on pronunciation, flow, and devotional understanding of the thousand names.",
    schedule: "Sundays · 6:30 AM IST",
    mode: "Online via Zoom",
    focus: "Memorisation support and repeat practice",
    status: "Active",
  },
  {
    slug: "basic-sanskrit-pronunciation",
    title: "Basic Sanskrit Pronunciation",
    description:
      "A support batch for new learners who want cleaner chanting before moving into longer shlokas and sahasranamams.",
    schedule: "Wednesdays · 7:30 PM IST",
    mode: "Online via Zoom",
    focus: "Akshara shuddhi, pace, and confidence",
    status: "Upcoming",
  },
];

export const joinClassOptions = classBatches.map((classBatch) => ({
  value: classBatch.slug,
  label: classBatch.title,
}));
