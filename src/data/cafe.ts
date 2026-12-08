export const CAFE_INFO = {
  name: "STORIES",
  fullName: "Stories Cafe",
  tagline: "Where Every Story Begins",
  subTagline: "Specialty Coffee • Sourdough Kitchen • Neapolitan Pizzas",
  address:
    "21, Dimple Row House, Beside Surat City Gymkhana, Behind Iscon Mall, Piplod, Surat, Gujarat 395007",
  shortAddress: "21, Dimple Row House, Piplod, Surat",
  landmark: "Beside Surat Gymkhana, Behind Iscon Mall",
  city: "Surat, Gujarat",
  phoneDisplay: "+91 63538 37452",
  phoneRaw: "916353837452",
  whatsappNumber: "916353837452",
  email: "hello@storiescafe.in",
  instagramHandle: "@storiescafe",
  instagramUrl: "https://www.instagram.com/",
  googleMapsShareUrl: "https://share.google/pQlRI6t0OXUevlLNr",
  googleMapsCoordsUrl:
    "https://www.google.com/maps/search/?api=1&query=21.1614089,72.7712723",
  magicpinUrl:
    "https://magicpin.in/Surat/Piplod/Restaurant/Stories-Cafe/store/2164914/photos",
  coordinates: {
    lat: 21.1614089,
    lng: 72.7712723,
  },
  rating: "4.3",
  reviewCount: "176+",
  costForTwo: "₹800 for two",
  hoursSummary: "Open Daily • 11:30 AM – 12:00 AM",
  hoursDetail: [
    { label: "Around the Clock Menu", time: "All Operating Hours (11:30 AM onwards)" },
    { label: "After 1:01 PM Kitchen", time: "1:01 PM – Closing (Pizzas, Pasta & Rice)" },
    { label: "Coffee & Dessert Bar", time: "Open Daily • 11:30 AM – Midnight" },
  ],
  preOrderNote: "Order ahead online and pay easily at the counter on arrival.",
} as const;

export interface CafeSpace {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  highlight: string;
}

export const CAFE_SPACES: CafeSpace[] = [
  {
    id: "moon-lounge",
    title: "The Glowing Moon Lounge",
    subtitle: "Cozy Indoor Sofa Seating",
    description:
      "Warm leather sofas beneath our signature backlit crescent moon wall, complete with board games and marble tables made for long conversations.",
    image: "/images/interior/interior-moon-lounge.jpg",
    highlight: "Signature Ambience",
  },
  {
    id: "typewriter-wall",
    title: "The Storyteller Corner",
    subtitle: "Hand-Painted Mural & Reading Nook",
    description:
      "Inspired by vintage typewriters and coffee-table tales—an intimate indoor corner ideal for remote work, dates, and evening catch-ups.",
    image: "/images/interior/interior-typewriter-mural.jpg",
    highlight: "Work & Hangout Friendly",
  },
  {
    id: "brew-bar",
    title: "Espresso & Manual Brew Bar",
    subtitle: "V60 • AeroPress • Chemex",
    description:
      "From crisp double-shot espressos pulled on our matte-black bar to slow manual pours on Hario V60, AeroPress, and Chemex.",
    image: "/images/interior/interior-brew-shelf.jpg",
    highlight: "Specialty Coffee Craft",
  },
  {
    id: "glass-patio",
    title: "Sunlit Glass Patio & Courtyard",
    subtitle: "Bungalow Courtyard Vibes",
    description:
      "Tucked inside Dimple Row House with warm Edison string lights, lush greenery, and a breezy glass-enclosed lounge.",
    image: "/images/exterior/exterior-dusk-sign.jpg",
    highlight: "Evening String Lights",
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: "spaces" | "coffee" | "food";
  aspect?: "tall" | "wide" | "square";
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g-1",
    src: "/images/exterior/exterior-dusk-sign.jpg",
    title: "Stories Bungalow Courtyard at Dusk",
    category: "spaces",
    aspect: "wide",
  },
  {
    id: "g-2",
    src: "/images/interior/interior-moon-lounge.jpg",
    title: "The Moon Wall Lounge & Chess Tables",
    category: "spaces",
    aspect: "wide",
  },
  {
    id: "g-3",
    src: "/images/coffee-drinks/espresso-extraction.jpg",
    title: "Fresh Double Espresso Extraction",
    category: "coffee",
    aspect: "square",
  },
  {
    id: "g-4",
    src: "/images/food-desserts/biscoff-frappe-blueberry-cheesecake.jpg",
    title: "Biscoff Frappe & Blueberry Cheesecake",
    category: "food",
    aspect: "tall",
  },
  {
    id: "g-5",
    src: "/images/interior/interior-brew-shelf.jpg",
    title: "Manual Brew Shelf: AeroPress, V60 & Chemex",
    category: "coffee",
    aspect: "wide",
  },
  {
    id: "g-6",
    src: "/images/interior/interior-typewriter-mural.jpg",
    title: "Storyteller Mural Seating",
    category: "spaces",
    aspect: "tall",
  },
  {
    id: "g-7",
    src: "/images/food-desserts/pasta-skillet-cheesecake.jpg",
    title: "Creamy Skillet Pasta & Chocolate Cheesecake",
    category: "food",
    aspect: "wide",
  },
  {
    id: "g-8",
    src: "/images/coffee-drinks/iced-espresso-layered.jpg",
    title: "Iced Espresso Tonic & Layered Latte",
    category: "coffee",
    aspect: "tall",
  },
  {
    id: "g-9",
    src: "/images/food-desserts/neapolitan-pizza-lounge.jpg",
    title: "Fresh Neapolitan Pizza in the Lounge",
    category: "food",
    aspect: "tall",
  },
  {
    id: "g-10",
    src: "/images/interior/interior-espresso-bar.jpg",
    title: "Matte-Black Espresso Station",
    category: "coffee",
    aspect: "wide",
  },
  {
    id: "g-11",
    src: "/images/food-desserts/strawberry-cheesecake-menu.jpg",
    title: "Strawberry Cheesecake & Table Menu",
    category: "food",
    aspect: "wide",
  },
  {
    id: "g-12",
    src: "/images/interior/interior-patio-glass.jpg",
    title: "Glass Partition Lounge",
    category: "spaces",
    aspect: "tall",
  },
  {
    id: "g-13",
    src: "/images/coffee-drinks/drinks-flight-table.jpg",
    title: "Iced Coffee, Coolers & Mocktail Flight",
    category: "coffee",
    aspect: "wide",
  },
  {
    id: "g-14",
    src: "/images/interior/interior-hallway-tiles.jpg",
    title: "Vintage Mosaic Tile Passage",
    category: "spaces",
    aspect: "tall",
  },
  {
    id: "g-15",
    src: "/images/food-desserts/dark-chocolate-cheesecake.jpg",
    title: "Dark Chocolate Ganache Cheesecake",
    category: "food",
    aspect: "square",
  },
  {
    id: "g-16",
    src: "/images/exterior/exterior-day-sign.jpg",
    title: "Daytime Entrance at Dimple Row House",
    category: "spaces",
    aspect: "wide",
  },
];

export const GUEST_REVIEWS = [
  {
    id: "r-1",
    author: "Aarav Mehta",
    rating: 5,
    source: "Google & Local Guides",
    quote:
      "Calm bungalow ambience behind Iscon Mall. Their Rosatella Pasta and Biscoff Frappe are our weekly Piplod ritual.",
    ordered: "Rosatella Pasta • Biscoff Frappe",
  },
  {
    id: "r-2",
    author: "Diya Patel",
    rating: 5,
    source: "Surat Foodies",
    quote:
      "Love that so many pizzas, pastas, and sourdough sandwiches come in Jain options without losing any flavor. Moon lounge lighting is gorgeous.",
    ordered: "Pablo Pesto Pizza (J) • Blueberry Cheesecake",
  },
  {
    id: "r-3",
    author: "Kabir Desai",
    rating: 4,
    source: "Dineout & Magicpin",
    quote:
      "Finally a quiet hangout spot in Piplod with real manual brews, crisp sourdough open toast, and zero loud rush.",
    ordered: "Spinach Mushroom Toast • Iced Espresso",
  },
] as const;
