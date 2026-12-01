export type PhotoCategory =
  | "Sacred Darshan"
  | "Nallamala Parikrama"
  | "Kirtan & Sanga"
  | "Yatra Moments";

export interface YatraPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: PhotoCategory;
  featured?: boolean;
}

export interface YatraVideo {
  id: string;
  title: string;
  duration: string;
  description: string;
  thumbnail: string;
  youtubeId?: string;
  mp4Url?: string;
  tag: string;
}

export interface YatraExperience {
  id: string;
  quote: string;
  author: string;
  role: string;
  photo: string;
  location: string;
}

export const PHOTO_CATEGORIES: Array<"All" | PhotoCategory> = [
  "All",
  "Sacred Darshan",
  "Nallamala Parikrama",
  "Kirtan & Sanga",
  "Yatra Moments",
];

export const AHOBILAM_PHOTOS: YatraPhoto[] = [
  {
    id: "aho-17",
    src: "/images/ahobilam-2026/ahobilam-17.jpg",
    title: "Sacred Rajagopuram Against the Hills",
    caption:
      "The vibrant multi-tiered gopuram framed by the verdant Nallamala forest hills of Ahobilam.",
    category: "Sacred Darshan",
    featured: true,
  },
  {
    id: "aho-11",
    src: "/images/ahobilam-2026/ahobilam-11.jpg",
    title: "Evening Arati Darshan",
    caption:
      "Lamps offered to the beautifully garlanded Deities beneath an ornate silver prabhavali.",
    category: "Sacred Darshan",
    featured: true,
  },
  {
    id: "aho-18",
    src: "/images/ahobilam-2026/ahobilam-18.jpg",
    title: "Forest Sankirtan Among Boulders",
    caption:
      "Mridanga and harmonium kirtan echoing through the canyon during the Upper Ahobilam trek.",
    category: "Kirtan & Sanga",
    featured: true,
  },
  {
    id: "aho-02",
    src: "/images/ahobilam-2026/ahobilam-02.jpg",
    title: "Ugra Stambha — Lord Narasimhadeva & Prahlada",
    caption:
      "A vivid reminder of the Lord bursting forth from the pillar to protect His young devotee Prahlada Maharaja.",
    category: "Sacred Darshan",
    featured: true,
  },
  {
    id: "aho-29",
    src: "/images/ahobilam-2026/ahobilam-29.jpg",
    title: "Ascending the Cliffside Steps",
    caption:
      "Devotees climbing together along the rock-hewn steps leading to the sacred cave shrines.",
    category: "Nallamala Parikrama",
    featured: true,
  },
  {
    id: "aho-20",
    src: "/images/ahobilam-2026/ahobilam-20.jpg",
    title: "Hari Bol at Yogananda Narasimha!",
    caption:
      "Boundless enthusiasm outside Sri Yogananda Narasimha Swamy Sannidhi.",
    category: "Yatra Moments",
    featured: true,
  },
  {
    id: "aho-25",
    src: "/images/ahobilam-2026/ahobilam-25.jpg",
    title: "Radiant Joy in Sanga",
    caption:
      "Warm smiles and fresh flower garlands on the way between the nine Narasimha shrines.",
    category: "Kirtan & Sanga",
    featured: true,
  },
  {
    id: "aho-38",
    src: "/images/ahobilam-2026/ahobilam-38.jpg",
    title: "Garlanded Deities in Sanctum",
    caption:
      "Intimate darshan of the worshipable Deities adorned with lotus-style garlands and lamps.",
    category: "Sacred Darshan",
    featured: true,
  },
  {
    id: "aho-39",
    src: "/images/ahobilam-2026/ahobilam-39.jpg",
    title: "Sisters in Devotion",
    caption:
      "Joyful matajis gathered outside the temple mandapa after darshan and kirtan.",
    category: "Yatra Moments",
    featured: true,
  },
  {
    id: "aho-35",
    src: "/images/ahobilam-2026/ahobilam-35.jpg",
    title: "Generations Walking in Tradition",
    caption:
      "Father and young son walking barefoot across the ancient stone courtyard of Lower Ahobilam.",
    category: "Sacred Darshan",
    featured: true,
  },
  {
    id: "aho-12",
    src: "/images/ahobilam-2026/ahobilam-12.jpg",
    title: "Heartfelt Harmonium Kirtan",
    caption:
      "Leading the holy names along the forest trail, turning every uphill step into meditation.",
    category: "Kirtan & Sanga",
    featured: true,
  },
  {
    id: "aho-31",
    src: "/images/ahobilam-2026/ahobilam-31.jpg",
    title: "Quiet Japa in the Forest",
    caption:
      "Chanting the Hare Krishna maha-mantra surrounded by the serenity of the Nallamala hills.",
    category: "Nallamala Parikrama",
    featured: true,
  },
  {
    id: "aho-01",
    src: "/images/ahobilam-2026/ahobilam-01.jpg",
    title: "Preserving Pilgrimage Memories",
    caption:
      "Capturing candid scenes along the morning departure for the shrines.",
    category: "Yatra Moments",
  },
  {
    id: "aho-03",
    src: "/images/ahobilam-2026/ahobilam-03.jpg",
    title: "Sharing Realizations in the Courtyard",
    caption:
      "Speaking about the pastimes of Lord Narasimhadeva inside the temple precincts.",
    category: "Kirtan & Sanga",
  },
  {
    id: "aho-04",
    src: "/images/ahobilam-2026/ahobilam-04.jpg",
    title: "Young Pilgrim with Tilak",
    caption:
      "Wearing the Mayapur Institute Ahobilam cap and bright Urdhva-pundra tilak.",
    category: "Yatra Moments",
  },
  {
    id: "aho-05",
    src: "/images/ahobilam-2026/ahobilam-05.jpg",
    title: "Clapping in Blissful Kirtan",
    caption:
      "Pure devotional happiness during congregational chanting in the temple corridor.",
    category: "Kirtan & Sanga",
  },
  {
    id: "aho-06",
    src: "/images/ahobilam-2026/ahobilam-06.jpg",
    title: "Humble Greetings on the Road",
    caption:
      "Offering pranamas from the yatra jeep as devotees journey between Lower and Upper Ahobilam.",
    category: "Yatra Moments",
  },
  {
    id: "aho-07",
    src: "/images/ahobilam-2026/ahobilam-07.jpg",
    title: "Steep Rocky Ascent",
    caption:
      "Supporting each other across rugged boulders on the way to Jwala Narasimha.",
    category: "Nallamala Parikrama",
  },
  {
    id: "aho-08",
    src: "/images/ahobilam-2026/ahobilam-08.jpg",
    title: "Kirtan Pause Under the Canopy",
    caption:
      "Gathering on shaded rocks mid-trek for refreshing kirtan and spiritual association.",
    category: "Kirtan & Sanga",
  },
  {
    id: "aho-09",
    src: "/images/ahobilam-2026/ahobilam-09.jpg",
    title: "Moment of Silent Prayer",
    caption:
      "Senior pilgrim offering heartfelt prayers before entering the sacred dham.",
    category: "Yatra Moments",
  },
  {
    id: "aho-10",
    src: "/images/ahobilam-2026/ahobilam-10.jpg",
    title: "Keeper of Ancient Tradition",
    caption:
      "A traditional Sri Vaishnava elder inside the centuries-old stone mandapa.",
    category: "Sacred Darshan",
  },
  {
    id: "aho-13",
    src: "/images/ahobilam-2026/ahobilam-13.jpg",
    title: "Three Generations in One Jeep",
    caption:
      "Smiling pilgrims riding together toward the next Navanarasimha darshan.",
    category: "Yatra Moments",
  },
  {
    id: "aho-14",
    src: "/images/ahobilam-2026/ahobilam-14.jpg",
    title: "Fellowship Between Shrines",
    caption:
      "Matajis sharing stories and prasadam during the bumpy mountain jeep rides.",
    category: "Yatra Moments",
  },
  {
    id: "aho-15",
    src: "/images/ahobilam-2026/ahobilam-15.jpg",
    title: "Dappled Sunlight on the Forest Path",
    caption:
      "Walking through tranquil woodland trails connecting the hillside temples.",
    category: "Nallamala Parikrama",
  },
  {
    id: "aho-16",
    src: "/images/ahobilam-2026/ahobilam-16.jpg",
    title: "Descending Upper Ahobilam",
    caption:
      "Pilgrims returning down the stone stairway lined by towering rock walls.",
    category: "Nallamala Parikrama",
  },
  {
    id: "aho-19",
    src: "/images/ahobilam-2026/ahobilam-19.jpg",
    title: "Childlike Joy in the Dham",
    caption:
      "Even the youngest pilgrims felt right at home in the joyous atmosphere of the yatra.",
    category: "Yatra Moments",
  },
  {
    id: "aho-21",
    src: "/images/ahobilam-2026/ahobilam-21.jpg",
    title: "Mayapur Institute Yatra Caps",
    caption:
      "Enthusiastic devotees sporting their Ahobilam 2026 caps on the trail.",
    category: "Yatra Moments",
  },
  {
    id: "aho-22",
    src: "/images/ahobilam-2026/ahobilam-22.jpg",
    title: "Sadhu by the Temple Steps",
    caption:
      "A serene ascetic standing beside the painted steps of the hillside shrine.",
    category: "Sacred Darshan",
  },
  {
    id: "aho-23",
    src: "/images/ahobilam-2026/ahobilam-23.jpg",
    title: "Gateway to Sri Prahlada Varada Temple",
    caption:
      "Approaching the towering Lower Ahobilam gopuram for morning darshan.",
    category: "Sacred Darshan",
  },
  {
    id: "aho-24",
    src: "/images/ahobilam-2026/ahobilam-24.jpg",
    title: "Folded Hands at the Sanctum",
    caption:
      "Sannyasis and pilgrims standing in reverence before the temple sanctum.",
    category: "Sacred Darshan",
  },
  {
    id: "aho-26",
    src: "/images/ahobilam-2026/ahobilam-26.jpg",
    title: "Arrival at the Temple Courtyard",
    caption:
      "Pilgrims stepping through the historic stone entrance into the temple complex.",
    category: "Sacred Darshan",
  },
  {
    id: "aho-27",
    src: "/images/ahobilam-2026/ahobilam-27.jpg",
    title: "Always Ready for Sankirtan",
    caption:
      "Carrying mridanga and harmonium across the mountains so kirtan never stops.",
    category: "Kirtan & Sanga",
  },
  {
    id: "aho-28",
    src: "/images/ahobilam-2026/ahobilam-28.jpg",
    title: "Victory Arms Raised in Devotion",
    caption:
      "Celebrating the climb along the cliff-lined Upper Ahobilam trail.",
    category: "Nallamala Parikrama",
  },
  {
    id: "aho-30",
    src: "/images/ahobilam-2026/ahobilam-30.jpg",
    title: "Guiding the Pilgrimage Party",
    caption:
      "Sharing instructions and historical context so every devotee enters the mood of the dham.",
    category: "Kirtan & Sanga",
  },
  {
    id: "aho-32",
    src: "/images/ahobilam-2026/ahobilam-32.jpg",
    title: "Devotional Radiance",
    caption:
      "Bright smiles and sacred tilak reflecting the bliss of dham-vasa.",
    category: "Yatra Moments",
  },
  {
    id: "aho-33",
    src: "/images/ahobilam-2026/ahobilam-33.jpg",
    title: "Darshan of the Sacred Black-Stone Deity",
    caption:
      "A deeply moving close-up darshan of Lord Narasimhadeva adorned with fresh garlands.",
    category: "Sacred Darshan",
  },
  {
    id: "aho-34",
    src: "/images/ahobilam-2026/ahobilam-34.jpg",
    title: "Auspicious Nadaswaram Melody",
    caption:
      "Traditional temple musicians welcoming pilgrims with sacred ragas.",
    category: "Sacred Darshan",
  },
  {
    id: "aho-36",
    src: "/images/ahobilam-2026/ahobilam-36.jpg",
    title: "Blessings & Prasadam by the Temple Wall",
    caption:
      "Warm exchanges with local temple priests and devotees in the sun-baked courtyard.",
    category: "Yatra Moments",
  },
  {
    id: "aho-37",
    src: "/images/ahobilam-2026/ahobilam-37.jpg",
    title: "Smiling Faces on the Jeep Ride",
    caption:
      "Even after hours of trekking, the joy of Vaishnava sanga kept everyone energized.",
    category: "Yatra Moments",
  },
];

// Add your YouTube IDs (e.g. youtubeId: "dQw4w9WgXcQ") or local .mp4 paths
// under /public/videos/ to display embedded video players directly here.
export const AHOBILAM_VIDEOS: YatraVideo[] = [
  {
    id: "vid-1",
    title: "Ahobilam Yatra 2026 — Official Aftermovie",
    duration: "04:15",
    description:
      "Darshan of the nine Narasimha temples across Upper & Lower Ahobilam, mountain treks, and ecstatic forest kirtan.",
    thumbnail: "/images/ahobilam-2026/ahobilam-17.jpg",
    tag: "Yatra Highlight Film",
    // youtubeId: "YOUR_YOUTUBE_VIDEO_ID_1",
  },
  {
    id: "vid-2",
    title: "Sankirtan Echoing Through the Nallamala Canyon",
    duration: "02:48",
    description:
      "Devotees pausing mid-trek on granite boulders with mridanga and harmonium to chant the Hare Krishna maha-mantra.",
    thumbnail: "/images/ahobilam-2026/ahobilam-18.jpg",
    tag: "Forest Kirtan",
    // youtubeId: "YOUR_YOUTUBE_VIDEO_ID_2",
  },
  {
    id: "vid-3",
    title: "Pilgrims Reflect on Lord Narasimhadeva's Mercy",
    duration: "03:20",
    description:
      "Short heart-to-heart realizations shared by devotees after visiting Prahlada Varada, Jwala, and Pavana Narasimha.",
    thumbnail: "/images/ahobilam-2026/ahobilam-25.jpg",
    tag: "Devotee Realizations",
    // youtubeId: "YOUR_YOUTUBE_VIDEO_ID_3",
  },
];

export const AHOBILAM_EXPERIENCES: YatraExperience[] = [
  {
    id: "exp-1",
    quote:
      "Climbing the rocky trails of Upper Ahobilam with mridanga and harmonium kirtan turned every steep step into an offering. You don't just visit a holy place—in Vaishnava sanga, the holy place enters your heart.",
    author: "On the Trail to Upper Ahobilam",
    role: "Ahobilam Yatra 2026 Reflection",
    location: "Nallamala Forest Trek",
    photo: "/images/ahobilam-2026/ahobilam-25.jpg",
  },
  {
    id: "exp-2",
    quote:
      "Seeing children, elders, and devotees from around the world encouraging each other up to Jwala Narasimha and sitting quietly for japa in the Nallamala hills was unforgettable. Now we are eagerly waiting for Ayodhya in Damodara!",
    author: "Travelling Across Generations",
    role: "Ahobilam Yatra 2026 Reflection",
    location: "Sri Yogananda Narasimha Sannidhi",
    photo: "/images/ahobilam-2026/ahobilam-32.jpg",
  },
  {
    id: "exp-3",
    quote:
      "From katha at every shrine to simple prasadam and mountain jeep rides between the temples, being cared for as one family allowed us to focus completely on hearing, chanting, and taking darshan.",
    author: "Katha, Prasadam & Fellowship",
    role: "Ahobilam Yatra 2026 Reflection",
    location: "Lower Ahobilam Courtyard",
    photo: "/images/ahobilam-2026/ahobilam-03.jpg",
  },
];

export const AYODHYA_PHOTOS = [
  {
    id: "ayo-night",
    src: "/images/ayodhya-2027/ayodhya-mandir-night.jpg",
    title: "Sri Ram Mandir Illuminated at Night",
    caption:
      "Golden Deepotsav-style lighting across the temple tiers—a glimpse of the serene Damodara Month evenings awaiting pilgrims in Ayodhya Dham.",
  },
  {
    id: "ayo-ram-lalla",
    src: "/images/ayodhya-2027/ayodhya-ram-lalla.jpg",
    title: "Sacred Darshan of Sri Ram Lalla",
    caption:
      "Lord Sri Ramacandra adorned in radiant golden ornaments and fresh flower garlands inside the sanctum.",
  },
  {
    id: "ayo-courtyard",
    src: "/images/ayodhya-2027/ayodhya-mandir-courtyard.jpg",
    title: "Grand Temple Courtyard & Pilgrim Gathering",
    caption:
      "Devotees gathering in reverence across the expansive sandstone precincts of Sri Ayodhya Dham.",
  },
  {
    id: "ayo-sunrise",
    src: "/images/ayodhya-2027/ayodhya-mandir-sunrise.jpg",
    title: "Dawn Over the Temple Shikhara",
    caption:
      "Golden morning light rising behind the Nagara-style spire and saffron flag of Ayodhya Dham.",
  },
  {
    id: "ayo-closeup",
    src: "/images/ayodhya-2027/ayodhya-ram-lalla-closeup.jpg",
    title: "Graceful Glance of the Lord",
    caption:
      "Close-up darshan of Sri Ram Lalla smiling gently beneath floral garlands.",
  },
];

export const AYODHYA_HIGHLIGHTS = [
  {
    title: "Damodara (Kartik) Month 2027",
    subtitle: "October – November 2027 (Exact Dates TBA)",
    description:
      "Experience the most auspicious month of the year in the sacred birthplace of Lord Sri Ramacandra, offering ghee lamps and Damodarashtakam daily in deep devotional association.",
  },
  {
    title: "Sacred Shrines & Pastime Places",
    subtitle: "Janmabhoomi, Kanak Bhawan & Hanumangarhi",
    description:
      "Guided parikrama of Ayodhya's principal temples and ancient kundas with rich Ramayana and Gaudiya Vaishnava katha illuminating every stop.",
  },
  {
    title: "Sarayu River Evening Deepotsav",
    subtitle: "Aarti & Lamps by the Sacred Banks",
    description:
      "Gather along the glowing ghats of the Sarayu River for evening sankirtan, katha, and lamp offerings in the serene Kartik twilight.",
  },
  {
    title: "Mayapur Institute Care & Sanga",
    subtitle: "Thoughtful Arrangements Ahead",
    description:
      "Once we gauge devotee interest through this free pre-registration, we will finalize and share dates, itinerary, accommodation tiers, and prasadam arrangements.",
  },
];
