export type LibraryShloka = {
  slug: string;
  title: string;
  summary: string;
  href?: string;
  image: {
    src: string;
    alt: string;
  };
  badge?: string;
  metaIcon: string;
  metaLabel: string;
};

export const libraryShlokas: LibraryShloka[] = [
  {
    slug: "vishnu-sahasranamam",
    title: "Vishnu Sahasranamam",
    summary:
      'The "Thousand Names of Vishnu," a revered hymn for devotion, mental steadiness, and contemplative chanting.',
    href: "/library/vishnu-sahasranamam",
    badge: "Popular",
    metaIcon: "schedule",
    metaLabel: "15 mins",
    image: {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAv5GjswhvieUEw4S1wQYbQibBgy5Z8NNXx2atPiGOAlpHJHLjEpNbmudOJtMUbbJEDbdFVTpdK3K_3gGUC0Mg1RTE3FokGIMbD6BzDsESr_D6wlLLdrsYMiL_VvLJX7hhXajHHz5HkcDMvw9Jg2M5CtbdYYWSuGFlm5Frmom8Knl3mK5TlpCwcrfAORd7GL_9a9-b8CGUw6xZ3ds_pIhOkFMKNRdygtmSjxfM_jyfqW18V26EUXbeMUNjs9nc2jbTzbWrdlxEupAiv",
      alt: "A divine depiction of Lord Vishnu resting on Adishesha in a celestial ocean.",
    },
  },
  {
    slug: "narayaneeyam",
    title: "Narayaneeyam",
    summary:
      "A poetic condensation of the Bhagavata Purana, organised into 100 dasakams for focused study and chanting.",
    href: "/library/narayaneeyam",
    badge: "100 Dasakams",
    metaIcon: "menu_book",
    metaLabel: "100 chapters",
    image: {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfpNX2-VCRVjJE8AY7-XTZXeklF75YlHv1_VEAyD8yCSt5vcXgvQtFzMmHTvbxHjupZxK0BWAyWkX7zB_R36QCnyePcxpvYyQwxGpSxsY-neZ5WLAQ50JhVzh4TX6xXh_PhZwDBVlLCYv9YqNEcoDCNytMK4OBhS0QZWnRNpI5Qmf1xQB_aFqJJqPSlB8i06VRNpf8dGI4Jvi1q6z9tMZtI910sqm9-utzAajTtx0dzUkdIpUeTDAWRGrJOCzl_41B6wDRI5eBc07n",
      alt: "A serene South Indian temple interior at dawn.",
    },
  },
  {
    slug: "lalitha-sahasranamam",
    title: "Lalitha Sahasranamam",
    summary:
      "A sacred hymn to the Divine Mother, traditionally studied with reverence, rhythm, and layered meaning.",
    metaIcon: "menu_book",
    metaLabel: "1,000 names",
    image: {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkNptTTsG7qF8YsbtpttXN_lp3Jdt4p3hJwLFQqrMg_diLLO8JqoeYX53Dt4apNYd3Wdfusi9JNP5zj0MEfily5qxOf9QV07IuIxraztV1fQemZpDluj0IX_OMh33NJFz2aVsvrkJefNIjj1szGA6eQtDOw2J6-KDntD1H5REZEQvgUXLkMnhBcd0I5oJiPycAs7y-X1AnrZiWmJNQa7ctjrkhXLvdNtr6HnmJmeE-aM_3oWLL4GUSfXI-InON09mCYO7mFUJnRM12",
      alt: "A radiant artistic rendering of Goddess Lalitha seated on a golden throne.",
    },
  },
  {
    slug: "shiva-mahimna-stotram",
    title: "Shiva Mahimna Stotram",
    summary:
      "A Sanskrit hymn praising the greatness of Lord Shiva through contemplative and expansive poetic imagery.",
    metaIcon: "verified",
    metaLabel: "Sanskrit / Tamil",
    image: {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuANm2Zq2EuxTqyMVlLgxjoSM2n8lT538eSY_4WoD1wUwwL0QBHqqb34NxvMWpyp3yPb0FM1RwxyC8RZgpvBhyECNPSZ7vGPsRq2gfVVKOncloBikCn5C_udS7um6tSH8s8QAwEpaVLeAEiuutucydd16pDT7Iy90tS1n_MeXMUfFYYcXJJ4rYocQOfmW_a6nQk6T4WqHfyHe67WIw2HflB9eOOaXq6wlK9rwsoP5OPbiAjiHnewL7_iSDoFVejE5LREfJqZGNktNp_d",
      alt: "A Himalayan night landscape symbolising Mount Kailash and Shiva.",
    },
  },
  {
    slug: "ganesha-pancharatnam",
    title: "Ganesha Pancharatnam",
    summary:
      "A compact devotional text often recommended for early learners beginning a daily chanting practice.",
    metaIcon: "star",
    metaLabel: "Beginner-friendly",
    image: {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCul2x60JGrVkG_btnU-9v5Iv1YtQCKPZOCpeRdJvc8Knnnwtg6XI6-J85wZXXyxNtDlLI0RntMLweXYhAlGEAafDe5ZUC61hoblW3KjcUf7g9deNG31P7hxcmz1tqtX9tRfzEQ6lDW7E_uR6YqoKj1Z6dOxjOPnGmj9Gwl8tdFgF8HufLPLNe5zoiCJwq2_xPbk4LPdm9alS97I38B3-4nFuRWE3hX0unehmDimbQgfKn5yZhu-f7Uc_uRaQX9HzGFANVIUcSAeu78",
      alt: "A carved stone Ganesha idol with marigold flowers and temple lamps.",
    },
  },
  {
    slug: "ashtalakshmi-stotram",
    title: "Ashtalakshmi Stotram",
    summary:
      "A hymn celebrating the eight forms of Lakshmi, often approached through meaning, melody, and repetition.",
    metaIcon: "favorite",
    metaLabel: "Devotional",
    image: {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmP7-UyzE9FdXKVrzbUPK8PRUv-5UNT-LGjnDS3jlzwAr84joaEDCgzsG5w82CA250z5XymGeECl5hGI9QVQn4SrIFWHfwU85l4z5XQMZwFE9-xVzP3i6yYQIKjCOBnTRUjnhWBm76Yep9_RaxK9mFHLmL6VIRJw2hC7IzGIIer33MhC8KzHCdAKaLFeLdbUtIUUJqOpxD4KW8dyEVlUyq1Gox8cd-hNKDGoYsOg2z8-OwthhnVEOXKR6KPyMTwBYtjfhJS3JPAKFM",
      alt: "A digital painting representing the eight forms of Goddess Lakshmi.",
    },
  },
  {
    slug: "hanuman-chalisa",
    title: "Hanuman Chalisa",
    summary:
      "A widely recited 40-verse hymn for strength, steadiness, and devotional energy in daily practice.",
    metaIcon: "menu_book",
    metaLabel: "40 verses",
    image: {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAdxvxxzsNXj28gzq54TBfuVWVl3qLFl2TGnrxInYfToPA54XO-9Unf_Z2lue9bdMfkuJULYQuF4Zb7QSWbJMvcEW33YUcJn6oRFLg4evNrGJeyjbstAIDDKjMY1GSfciBvE4p1zQup1QnQoHJ5Kv1SUD7eIa29epBeEalFs_Xue9GtXBdHaUXYsBOaBU5vG4HyENBo_M0SzbRivdzLxHk-vEI4-4mO_NON9rWj2Bq7HX9QoDR2RBFzAnVJO8c8dPwnXpuKzTjabiT",
      alt: "A dynamic devotional depiction of Lord Hanuman against a rising golden sun.",
    },
  },
];
