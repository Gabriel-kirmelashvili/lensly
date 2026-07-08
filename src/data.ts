import type { Creator, Review } from "./types";

const img = (seed: string, w = 640, h = 800) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;
const avatar = (n: number) => `https://i.pravatar.cc/200?img=${n}`;

export const STYLES = [
  "Wedding",
  "Portrait",
  "Fashion",
  "Cinematic",
  "Documentary",
  "Product",
  "Real Estate",
  "Travel",
];

export const LOCATIONS = [
  "New York, NY",
  "Los Angeles, CA",
  "Miami, FL",
  "London, UK",
  "Paris, FR",
];

export const EVENT_TYPES = [
  { id: "wedding", label: "Wedding", icon: "💍" },
  { id: "portrait", label: "Portrait Session", icon: "🧑‍🎨" },
  { id: "event", label: "Corporate Event", icon: "🏢" },
  { id: "fashion", label: "Fashion Shoot", icon: "👗" },
  { id: "product", label: "Product / Brand", icon: "📦" },
  { id: "music", label: "Music Video", icon: "🎬" },
];

function makeReviews(names: [string, number][], events: string[]): Review[] {
  const texts = [
    "Absolutely blew us away. Every frame felt intentional and cinematic.",
    "Professional, punctual, and the final gallery was stunning. Worth every cent.",
    "Captured moments we didn't even know happened. Incredible eye for light.",
    "The color grading is next level. Our whole team was speechless.",
    "Seamless from booking to delivery. Would hire again in a heartbeat.",
    "Made everyone feel comfortable on set. The results speak for themselves.",
  ];
  return names.map((n, i) => ({
    id: `rv-${i}-${n[0]}`,
    author: n[0],
    avatar: avatar(n[1]),
    rating: 5 - (i % 2 === 0 ? 0 : 0),
    event: events[i % events.length],
    text: texts[(i + n[1]) % texts.length],
    date: ["2w ago", "1mo ago", "2mo ago", "3mo ago"][i % 4],
  }));
}

export const CREATORS: Creator[] = [
  {
    id: "ava-lin",
    name: "Ava Lin",
    handle: "@avalin.visuals",
    role: "Photographer",
    location: "New York, NY",
    distanceKm: 3,
    avatar: avatar(5),
    cover: img("ava-cover", 900, 700),
    bio: "Editorial & wedding photographer chasing honest light. Featured in Vogue Weddings.",
    styles: ["Wedding", "Portrait", "Fashion"],
    rating: 4.9,
    reviewCount: 214,
    startingPrice: 1800,
    verified: true,
    supports4K: true,
    followers: 48200,
    portfolio: [
      { id: "a1", src: img("ava1"), type: "photo", likes: 3200, caption: "Golden hour at the vineyard" },
      { id: "a2", src: img("ava2"), type: "photo", likes: 2100, caption: "Editorial series — Noir" },
      { id: "a3", src: img("ava3"), type: "video", likes: 5400, caption: "Wedding film teaser" },
      { id: "a4", src: img("ava4"), type: "photo", likes: 1800, caption: "Studio portraits" },
      { id: "a5", src: img("ava5"), type: "photo", likes: 2600, caption: "Downtown rooftop" },
      { id: "a6", src: img("ava6"), type: "photo", likes: 1400, caption: "Backlit details" },
    ],
    equipment: [
      { category: "Camera", name: "Sony A1", spec: "50MP full-frame" },
      { category: "Video", name: "8K / 4K120", spec: "10-bit 4:2:2" },
      { category: "Lens", name: "GM Prime Set", spec: "24 / 35 / 85mm f1.4" },
      { category: "Lighting", name: "Profoto B10X", spec: "Portable strobes" },
    ],
    reviews: makeReviews(
      [["Marcus H.", 12], ["Sofia R.", 30], ["Daniel K.", 45], ["Priya N.", 8]],
      ["Wedding", "Engagement", "Editorial"]
    ),
    packages: [
      { id: "p1", name: "Essentials", price: 1800, duration: "4 hours", includes: ["4 hrs coverage", "80 edited photos", "Online gallery"] },
      { id: "p2", name: "Signature", price: 3200, duration: "8 hours", includes: ["Full-day coverage", "300 edited photos", "Highlight film", "Second shooter"] },
      { id: "p3", name: "Luxury", price: 5400, duration: "2 days", includes: ["2-day coverage", "600+ photos", "Cinematic film", "Album + prints"] },
    ],
  },
  {
    id: "leo-castro",
    name: "Leo Castro",
    handle: "@leocastro.films",
    role: "Videographer",
    location: "Los Angeles, CA",
    distanceKm: 11,
    avatar: avatar(13),
    cover: img("leo-cover", 900, 700),
    bio: "Cinematic storyteller. Music videos, brand films, and love stories in 8K.",
    styles: ["Cinematic", "Fashion", "Documentary"],
    rating: 4.8,
    reviewCount: 168,
    startingPrice: 2400,
    verified: true,
    supports4K: true,
    followers: 91300,
    portfolio: [
      { id: "l1", src: img("leo1"), type: "video", likes: 8800, caption: "Brand film — Aether" },
      { id: "l2", src: img("leo2"), type: "video", likes: 6100, caption: "Music video BTS" },
      { id: "l3", src: img("leo3"), type: "photo", likes: 2300, caption: "On location, Malibu" },
      { id: "l4", src: img("leo4"), type: "video", likes: 4500, caption: "Wedding cinematic" },
      { id: "l5", src: img("leo5"), type: "photo", likes: 1900, caption: "Frame grab" },
      { id: "l6", src: img("leo6"), type: "video", likes: 7200, caption: "Fashion reel" },
    ],
    equipment: [
      { category: "Camera", name: "RED Komodo-X", spec: "6K global shutter" },
      { category: "Video", name: "8K RAW / 4K240", spec: "Cinema DNG" },
      { category: "Support", name: "DJI Ronin 4D", spec: "Stabilized cinema" },
      { category: "Drone", name: "DJI Inspire 3", spec: "8K aerial" },
    ],
    reviews: makeReviews(
      [["Nina P.", 20], ["Omar Y.", 33], ["Grace L.", 41], ["Theo M.", 15]],
      ["Music Video", "Brand Film", "Wedding"]
    ),
    packages: [
      { id: "p1", name: "Reel", price: 2400, duration: "Half day", includes: ["60s social edit", "4K delivery", "1 revision"] },
      { id: "p2", name: "Story", price: 4800, duration: "Full day", includes: ["3-4 min film", "Full-day shoot", "Color grade", "Licensed music"] },
      { id: "p3", name: "Feature", price: 8900, duration: "Multi-day", includes: ["Cinematic feature", "Crew of 3", "Aerials", "Director's cut"] },
    ],
  },
  {
    id: "maya-okoye",
    name: "Maya Okoye",
    handle: "@maya.captures",
    role: "Photographer",
    location: "London, UK",
    distanceKm: 6,
    avatar: avatar(45),
    cover: img("maya-cover", 900, 700),
    bio: "Documentary & travel photographer. I chase stories, not just shots.",
    styles: ["Documentary", "Travel", "Portrait"],
    rating: 4.7,
    reviewCount: 132,
    startingPrice: 1200,
    verified: false,
    supports4K: false,
    followers: 27600,
    portfolio: [
      { id: "m1", src: img("maya1"), type: "photo", likes: 1500, caption: "Marrakech markets" },
      { id: "m2", src: img("maya2"), type: "photo", likes: 2400, caption: "Faces of Lisbon" },
      { id: "m3", src: img("maya3"), type: "photo", likes: 1200, caption: "Coastal dawn" },
      { id: "m4", src: img("maya4"), type: "photo", likes: 980, caption: "Street candid" },
      { id: "m5", src: img("maya5"), type: "photo", likes: 1700, caption: "Highland light" },
      { id: "m6", src: img("maya6"), type: "photo", likes: 2050, caption: "Portrait, Tokyo" },
    ],
    equipment: [
      { category: "Camera", name: "Fujifilm X-T5", spec: "40MP APS-C" },
      { category: "Lens", name: "Fujinon primes", spec: "23 / 33 / 56mm" },
      { category: "Bag", name: "Peak Design", spec: "Travel ready" },
    ],
    reviews: makeReviews(
      [["Ben C.", 51], ["Amara D.", 9], ["Luca F.", 22]],
      ["Travel", "Portrait", "Documentary"]
    ),
    packages: [
      { id: "p1", name: "Mini", price: 1200, duration: "2 hours", includes: ["2 hrs", "40 photos", "Gallery"] },
      { id: "p2", name: "Half Day", price: 2200, duration: "4 hours", includes: ["4 hrs", "120 photos", "Story sequence"] },
    ],
  },
  {
    id: "kai-rivera",
    name: "Kai Rivera",
    handle: "@kai.motion",
    role: "Videographer",
    location: "Miami, FL",
    distanceKm: 4,
    avatar: avatar(60),
    cover: img("kai-cover", 900, 700),
    bio: "Event & real estate videographer. Crisp 4K walkthroughs and aftermovies.",
    styles: ["Real Estate", "Cinematic", "Product"],
    rating: 4.6,
    reviewCount: 97,
    startingPrice: 900,
    verified: true,
    supports4K: true,
    followers: 15400,
    portfolio: [
      { id: "k1", src: img("kai1"), type: "video", likes: 1200, caption: "Penthouse tour" },
      { id: "k2", src: img("kai2"), type: "video", likes: 3400, caption: "Festival aftermovie" },
      { id: "k3", src: img("kai3"), type: "photo", likes: 800, caption: "Product hero" },
      { id: "k4", src: img("kai4"), type: "video", likes: 2100, caption: "Yacht showcase" },
      { id: "k5", src: img("kai5"), type: "photo", likes: 650, caption: "Interior detail" },
      { id: "k6", src: img("kai6"), type: "video", likes: 1900, caption: "Brand teaser" },
    ],
    equipment: [
      { category: "Camera", name: "Sony FX3", spec: "Full-frame cinema" },
      { category: "Video", name: "4K120 10-bit", spec: "S-Cinetone" },
      { category: "Drone", name: "DJI Mavic 3", spec: "5.1K aerial" },
    ],
    reviews: makeReviews(
      [["Rosa V.", 25], ["Ish T.", 38], ["Cara W.", 17]],
      ["Real Estate", "Event", "Product"]
    ),
    packages: [
      { id: "p1", name: "Walkthrough", price: 900, duration: "2 hours", includes: ["4K property tour", "Aerials", "48h delivery"] },
      { id: "p2", name: "Aftermovie", price: 1800, duration: "Event", includes: ["Full event", "2-3 min film", "Same-day teaser"] },
    ],
  },
  {
    id: "elena-frost",
    name: "Elena Frost",
    handle: "@elenafrost",
    role: "Photographer",
    location: "Paris, FR",
    distanceKm: 2,
    avatar: avatar(47),
    cover: img("elena-cover", 900, 700),
    bio: "High-fashion & beauty photographer. Editorial precision, painterly light.",
    styles: ["Fashion", "Portrait", "Product"],
    rating: 5.0,
    reviewCount: 88,
    startingPrice: 3000,
    verified: true,
    supports4K: true,
    followers: 63900,
    portfolio: [
      { id: "e1", src: img("elena1"), type: "photo", likes: 4200, caption: "Couture editorial" },
      { id: "e2", src: img("elena2"), type: "photo", likes: 3800, caption: "Beauty campaign" },
      { id: "e3", src: img("elena3"), type: "photo", likes: 2900, caption: "Studio strobe" },
      { id: "e4", src: img("elena4"), type: "video", likes: 5100, caption: "Fashion film" },
      { id: "e5", src: img("elena5"), type: "photo", likes: 3300, caption: "Monochrome set" },
      { id: "e6", src: img("elena6"), type: "photo", likes: 2700, caption: "Product luxe" },
    ],
    equipment: [
      { category: "Camera", name: "Hasselblad X2D", spec: "100MP medium format" },
      { category: "Lens", name: "XCD Primes", spec: "38 / 55 / 90mm" },
      { category: "Lighting", name: "Broncolor Siros", spec: "Studio strobes" },
    ],
    reviews: makeReviews(
      [["Yves L.", 3], ["Mina S.", 28], ["Claude B.", 19]],
      ["Fashion", "Beauty", "Editorial"]
    ),
    packages: [
      { id: "p1", name: "Editorial", price: 3000, duration: "Half day", includes: ["Studio + team", "Retouched set", "Usage license"] },
      { id: "p2", name: "Campaign", price: 6500, duration: "Full day", includes: ["Multi-look", "Retouching", "Motion + stills", "Broad license"] },
    ],
  },
  {
    id: "noah-park",
    name: "Noah Park",
    handle: "@noahpark.dp",
    role: "Videographer",
    location: "New York, NY",
    distanceKm: 8,
    avatar: avatar(52),
    cover: img("noah-cover", 900, 700),
    bio: "Director of Photography. Documentary and commercial work with soul.",
    styles: ["Documentary", "Cinematic", "Fashion"],
    rating: 4.9,
    reviewCount: 145,
    startingPrice: 2600,
    verified: true,
    supports4K: true,
    followers: 54800,
    portfolio: [
      { id: "n1", src: img("noah1"), type: "video", likes: 6600, caption: "Doc short — Tide" },
      { id: "n2", src: img("noah2"), type: "video", likes: 4900, caption: "Commercial spot" },
      { id: "n3", src: img("noah3"), type: "photo", likes: 1800, caption: "On set" },
      { id: "n4", src: img("noah4"), type: "video", likes: 5200, caption: "Portrait doc" },
      { id: "n5", src: img("noah5"), type: "photo", likes: 1500, caption: "Available light" },
      { id: "n6", src: img("noah6"), type: "video", likes: 3900, caption: "Brand story" },
    ],
    equipment: [
      { category: "Camera", name: "ARRI Alexa Mini LF", spec: "Large format cinema" },
      { category: "Video", name: "4.5K ARRIRAW", spec: "Log C4" },
      { category: "Lens", name: "Cooke S4", spec: "Anamorphic option" },
    ],
    reviews: makeReviews(
      [["Dana R.", 40], ["Sam K.", 11], ["Iris O.", 27]],
      ["Documentary", "Commercial", "Brand"]
    ),
    packages: [
      { id: "p1", name: "Spot", price: 2600, duration: "Half day", includes: ["Cinema package", "30-60s edit", "Color"] },
      { id: "p2", name: "Film", price: 5900, duration: "Full day", includes: ["Full crew", "3-5 min film", "Sound design"] },
    ],
  },
  {
    id: "zara-quinn",
    name: "Zara Quinn",
    handle: "@zaraq.photo",
    role: "Photographer",
    location: "Los Angeles, CA",
    distanceKm: 14,
    avatar: avatar(24),
    cover: img("zara-cover", 900, 700),
    bio: "Vibrant lifestyle & brand photographer. Color is my love language.",
    styles: ["Product", "Portrait", "Travel"],
    rating: 4.5,
    reviewCount: 76,
    startingPrice: 750,
    verified: false,
    supports4K: false,
    followers: 19200,
    portfolio: [
      { id: "z1", src: img("zara1"), type: "photo", likes: 1100, caption: "Brand lifestyle" },
      { id: "z2", src: img("zara2"), type: "photo", likes: 1600, caption: "Sunset series" },
      { id: "z3", src: img("zara3"), type: "photo", likes: 900, caption: "Flat lay" },
      { id: "z4", src: img("zara4"), type: "photo", likes: 1300, caption: "Candid joy" },
      { id: "z5", src: img("zara5"), type: "photo", likes: 700, caption: "Neon night" },
      { id: "z6", src: img("zara6"), type: "photo", likes: 1450, caption: "Coastal brand" },
    ],
    equipment: [
      { category: "Camera", name: "Canon R6 II", spec: "24MP full-frame" },
      { category: "Lens", name: "RF f2.8 zooms", spec: "24-70 / 70-200" },
    ],
    reviews: makeReviews(
      [["Toni B.", 5], ["Reid H.", 36], ["Val P.", 21]],
      ["Brand", "Lifestyle", "Portrait"]
    ),
    packages: [
      { id: "p1", name: "Content", price: 750, duration: "2 hours", includes: ["30 images", "Social crops", "48h turnaround"] },
      { id: "p2", name: "Brand Day", price: 1600, duration: "Half day", includes: ["100 images", "Product + lifestyle", "License"] },
    ],
  },
  {
    id: "hugo-mensah",
    name: "Hugo Mensah",
    handle: "@hugo.frames",
    role: "Videographer",
    location: "London, UK",
    distanceKm: 9,
    avatar: avatar(59),
    cover: img("hugo-cover", 900, 700),
    bio: "Wedding & event filmmaker. Emotional, timeless, never staged.",
    styles: ["Wedding", "Documentary", "Cinematic"],
    rating: 4.8,
    reviewCount: 121,
    startingPrice: 2000,
    verified: true,
    supports4K: true,
    followers: 34100,
    portfolio: [
      { id: "h1", src: img("hugo1"), type: "video", likes: 5300, caption: "Tuscany wedding" },
      { id: "h2", src: img("hugo2"), type: "video", likes: 4100, caption: "Elopement film" },
      { id: "h3", src: img("hugo3"), type: "photo", likes: 1700, caption: "Ceremony still" },
      { id: "h4", src: img("hugo4"), type: "video", likes: 3600, caption: "First dance" },
      { id: "h5", src: img("hugo5"), type: "photo", likes: 1200, caption: "Golden vows" },
      { id: "h6", src: img("hugo6"), type: "video", likes: 4800, caption: "Highlight reel" },
    ],
    equipment: [
      { category: "Camera", name: "Sony A7S III", spec: "4K120 low-light" },
      { category: "Support", name: "DJI RS 3 Pro", spec: "Gimbal" },
      { category: "Audio", name: "DJI Mic 2", spec: "Dual wireless" },
    ],
    reviews: makeReviews(
      [["Ella J.", 14], ["Marco D.", 48], ["Fay R.", 7]],
      ["Wedding", "Elopement", "Event"]
    ),
    packages: [
      { id: "p1", name: "Elopement", price: 2000, duration: "4 hours", includes: ["Intimate coverage", "2-min film", "4K"] },
      { id: "p2", name: "Full Wedding", price: 3900, duration: "Full day", includes: ["Full day", "5-7 min film", "Teaser", "Drone"] },
    ],
  },
];

export const CLIENT = {
  name: "Gabriel K.",
  handle: "@gabriel",
  avatar: avatar(68),
  location: "New York, NY",
  memberSince: "2025",
  savedCount: 12,
  bookings: [
    { id: "b1", creatorId: "ava-lin", event: "Wedding", date: "Aug 24, 2026", status: "Confirmed" as const },
    { id: "b2", creatorId: "leo-castro", event: "Brand Film", date: "Sep 12, 2026", status: "Pending" as const },
  ],
};

export function getCreator(id: string): Creator | undefined {
  return CREATORS.find((c) => c.id === id);
}
