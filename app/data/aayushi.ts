export type MoodCategory = "all" | "golden" | "festive" | "candid";

export interface PhotoMoment {
  id: number;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  mood: Exclude<MoodCategory, "all">;
  moodLabel: string;
  handNote: string;
  praise: string;
  detailHighlight: string;
  cardBg: string;
  badgeBg: string;
  badgeText: string;
  accentBorder: string;
  aspectClass: string;
}

export const PHOTO_MOMENTS: PhotoMoment[] = [
  {
    id: 1,
    src: "/1.png",
    alt: "Aayushi soaking in golden-hour sunlight in a crimson embroidered tunic",
    title: "Sun-Kissed Serenity",
    subtitle: "The Golden Hour Muse",
    mood: "golden",
    moodLabel: "Golden Hour",
    handNote: "when the sun finds its favorite person",
    praise:
      "Eyes closed, face tilted toward the late-afternoon sun, wearing crimson and tiny rainbow tassels—you don't just catch the golden hour, Aayushi, you are the reason it glows.",
    detailHighlight: "Warm sunlight, peaceful smile & colorful embroidered neckline",
    cardBg: "from-amber-50 via-orange-50/80 to-rose-50",
    badgeBg: "bg-amber-100",
    badgeText: "text-amber-900",
    accentBorder: "border-amber-200/80",
    aspectClass: "aspect-[4/4]",
  },
  {
    id: 2,
    src: "/2.png",
    alt: "Aayushi smiling warmly with her chin resting on her hand by sunlit plants",
    title: "The Warmest Gaze",
    subtitle: "Effortless Comfort",
    mood: "golden",
    moodLabel: "Golden Hour",
    handNote: "a smile that feels like home",
    praise:
      "Chin resting softly on your hand, surrounded by leafy greens and warm light—there is a quiet, comforting magic in your smile that makes every stressful day melt away.",
    detailHighlight: "Soft knowing smile, sunlit room & effortless warmth",
    cardBg: "from-rose-50 via-amber-50/70 to-orange-50",
    badgeBg: "bg-rose-100",
    badgeText: "text-rose-900",
    accentBorder: "border-rose-200/80",
    aspectClass: "aspect-[4/4]",
  },
  {
    id: 3,
    src: "/3.png",
    alt: "Aayushi in a shimmering golden-yellow mirror-work outfit under colorful festive drapes",
    title: "Marigold & Mirror-Work",
    subtitle: "Festive Sunshine",
    mood: "festive",
    moodLabel: "Festive Grace",
    handNote: "dressed in pure sunshine",
    praise:
      "Draped in shimmering gold under canopies of pink, tangerine, and yellow—with silver jhumkas and mehndi on your hands, you bring the kind of grace that turns a moment into a memory.",
    detailHighlight: "Golden brocade, silver jhumkas & vibrant festive drapes",
    cardBg: "from-yellow-50 via-amber-50 to-pink-50",
    badgeBg: "bg-yellow-100",
    badgeText: "text-amber-900",
    accentBorder: "border-yellow-300/80",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: 4,
    src: "/4.png",
    alt: "Aayushi in a maroon velvet blouse and berry-pink zari lehenga adjusting her skirt",
    title: "Candid Poetry",
    subtitle: "Mid-Twirl Elegance",
    mood: "festive",
    moodLabel: "Festive Grace",
    handNote: "even unposed, completely unforgettable",
    praise:
      "Caught mid-motion in deep maroon velvet, vermilion drape, and berry-magenta zari—hair falling softly across your face. Even when you aren't posing for the camera, you look like art.",
    detailHighlight: "Berry-magenta zari lehenga, marigold garlands & candid poise",
    cardBg: "from-fuchsia-50 via-rose-50 to-orange-50",
    badgeBg: "bg-fuchsia-100",
    badgeText: "text-fuchsia-900",
    accentBorder: "border-fuchsia-200/80",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: 5,
    src: "/5.png",
    alt: "Aayushi smiling brightly in traditional lehenga beside glowing marigold garlands",
    title: "Brighter Than Fairy Lights",
    subtitle: "Traditional Radiance",
    mood: "festive",
    moodLabel: "Festive Grace",
    handNote: "stealing the spotlight from every diya",
    praise:
      "Surrounded by marigold blooms and warm fairy lights, yet your smile outshines every single glow in the room. Tradition looks extraordinary on you because your joy wears it so lightly.",
    detailHighlight: "Radiant smile, festive marigold corner & golden border",
    cardBg: "from-orange-50 via-rose-50 to-amber-50",
    badgeBg: "bg-orange-100",
    badgeText: "text-orange-900",
    accentBorder: "border-orange-200/80",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: 6,
    src: "/6.png",
    alt: "Close-up cozy portrait of Aayushi hugging her knees with a tiny bindi and nose pin",
    title: "Effortlessly You",
    subtitle: "Bindi, Denim & Magic",
    mood: "candid",
    moodLabel: "Candid & Cozy",
    handNote: "my favorite kind of magic",
    praise:
      "Knees hugged up, sunglasses perched on your head, winged liner, a tiny bindi, and that delicate nose ring—proof that you don't need a grand stage to be completely captivating.",
    detailHighlight: "Tiny bindi, delicate nose ring & disarming genuine smile",
    cardBg: "from-violet-50 via-sky-50 to-rose-50",
    badgeBg: "bg-violet-100",
    badgeText: "text-violet-900",
    accentBorder: "border-violet-200/80",
    aspectClass: "aspect-[4/4]",
  },
];

export interface ComplimentNote {
  text: string;
  tag: string;
  accent: string;
}

export const COMPLIMENT_NOTES: ComplimentNote[] = [
  {
    text: "You have the rarest gift: you make ordinary afternoons feel like golden hour just by being in them.",
    tag: "Golden Hour Glow",
    accent: "from-amber-400 to-orange-500",
  },
  {
    text: "That tiny bindi paired with your nose ring and winged liner? Honestly, unfair levels of iconic.",
    tag: "Little Details",
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    text: "In festive gold and silver jhumkas, you carry yourself with the kind of grace people write songs about.",
    tag: "Festive Royalty",
    accent: "from-yellow-400 to-amber-500",
  },
  {
    text: "Your smile doesn't just brighten a photo—it genuinely changes the mood of everyone lucky enough to see it.",
    tag: "Pure Sunshine",
    accent: "from-rose-400 to-pink-500",
  },
  {
    text: "Even in your most candid, mid-laugh, adjusting-your-lehenga moments, you radiate effortless elegance.",
    tag: "Candid Charm",
    accent: "from-pink-500 to-rose-500",
  },
  {
    text: "You balance cozy, down-to-earth warmth and breathtaking traditional beauty like it's the easiest thing in the world.",
    tag: "Dual Magic",
    accent: "from-teal-400 to-sky-500",
  },
  {
    text: "The way your eyes light up when you're genuinely happy is easily the best view in any room.",
    tag: "Warmest Eyes",
    accent: "from-orange-400 to-rose-500",
  },
  {
    text: "You don't try too hard to stand out—your kindness, poise, and authenticity do all the talking.",
    tag: "Effortless",
    accent: "from-indigo-400 to-violet-500",
  },
  {
    text: "Every color—crimson, marigold, berry, or simple black denim—looks like it was invented with you in mind.",
    tag: "Color Muse",
    accent: "from-fuchsia-500 to-amber-500",
  },
  {
    text: "If peace and joy had a signature expression, it would look just like you closing your eyes in the afternoon sun.",
    tag: "Serenity",
    accent: "from-amber-500 to-rose-400",
  },
];

export interface AuraSwatch {
  name: string;
  hex: string;
  softBg: string;
  border: string;
  mood: string;
  description: string;
  photoRef: string;
}

export const AURA_SWATCHES: AuraSwatch[] = [
  {
    name: "Sunlit Crimson",
    hex: "#B91C3B",
    softBg: "bg-rose-50",
    border: "border-rose-300",
    mood: "Warm & Expressive",
    description:
      "Rich, heartfelt, and vibrant—just like your crimson embroidered tunic catching the late-afternoon sun.",
    photoRef: "/1.png",
  },
  {
    name: "Marigold Gold",
    hex: "#F59E0B",
    softBg: "bg-amber-50",
    border: "border-amber-300",
    mood: "Radiant & Joyful",
    description:
      "Pure celebratory sunshine—mirror-work shimmer, silver jhumkas, and a presence that lights up every gathering.",
    photoRef: "/3.png",
  },
  {
    name: "Berry Zari",
    hex: "#BE185D",
    softBg: "bg-pink-50",
    border: "border-pink-300",
    mood: "Graceful & Poised",
    description:
      "Deep magenta silk and woven gold—timeless, poetic, and effortlessly captivating in every candid frame.",
    photoRef: "/5.png",
  },
  {
    name: "Tangerine Canopy",
    hex: "#EA580C",
    softBg: "bg-orange-50",
    border: "border-orange-300",
    mood: "Lively & Unforgettable",
    description:
      "The warmth of marigold garlands and glowing fairy lights—bright, welcoming, and full of life.",
    photoRef: "/4.png",
  },
  {
    name: "Twilight Denim",
    hex: "#6366F1",
    softBg: "bg-indigo-50",
    border: "border-indigo-300",
    mood: "Cool & Effortless",
    description:
      "Cozy, real, and disarmingly charming—sunglasses on your head, a tiny bindi, and a smile that needs no filter.",
    photoRef: "/6.png",
  },
];
