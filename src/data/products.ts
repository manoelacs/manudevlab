import type { DemoKey } from "@/components/demos";

export type ProductStatus = "Pilot" | "In development" | "Coming soon" | "Planned";

export type Product = {
  slug: string;
  name: string;
  audience: string;
  status: ProductStatus;
  summary: string;
  description: string;
  features: string[];
  /** Button text on the product page. */
  cta: string;
  demo: DemoKey;
  demoCaption: string;
  /** One line that says why a customer would want it. */
  pitch: string;
  /** Card and poster image in /public/media. */
  image: string;
  imageAlt: string;
  /** Short silent film in /public/media, if the product has screens to show. */
  film?: string;
  /** Real product screens, shown with sample content. */
  screens?: { src: string; alt: string; caption: string }[];
  screenShape?: "phone" | "desktop";
  /** Working examples hosted elsewhere that anyone can open. */
  liveExamples?: { name: string; description: string; href: string }[];
};

/** Manudev Lab's own products. Keep each status honest: it is shown next to the name everywhere. */
export const products: Product[] = [
  {
    slug: "host-assistant",
    name: "Host Assistant",
    audience: "Short-term rental hosts",
    status: "Pilot",
    summary: "Answers guests on WhatsApp day and night, from the host's own guide.",
    description:
      "An AI assistant for rental hosts. It answers guest questions in their language using the host's own guide, and sends anything about money, complaints or emergencies straight to the host.",
    features: [
      "WhatsApp and web chat for guests",
      "Separate guides for each building and apartment",
      "Entrance map pin and how-to clips for arrival",
      "Host dashboard to read, reply and take over",
    ],
    cta: "Ask to join the pilot",
    demo: "host",
    demoCaption: "Sample guest conversation. Try the refund question to see the hand-off to the host.",
    pitch: "Your guests get answers at 2 a.m. You get to sleep.",
    image: "/media/host.jpg",
    imageAlt: "A phone showing a guest chat at night by the sea",
    film: "/media/host.mp4",
    screenShape: "phone",
    screens: [
      { src: "/media/screens/host3.jpg", alt: "The assistant explains late check-in and sends the entrance pin", caption: "Late arrivals get clear directions" },
      { src: "/media/screens/host6.jpg", alt: "The assistant answers a question in German", caption: "Guests write in their own language" },
      { src: "/media/screens/host9.jpg", alt: "The assistant tells a guest the host has been alerted about a leak", caption: "Problems reach you straight away" },
    ],
  },
  {
    slug: "digital-menus",
    name: "Fun Digital Menus",
    audience: "Restaurants and bars",
    status: "Coming soon",
    summary: "A paper menu turned into a digital one, with dish videos and ratings.",
    description:
      "Send a photo of your paper menu and get back a digital one that guests open on their phone, with short dish videos and star ratings.",
    features: [
      "Created from a photo of your current menu",
      "Several languages for tourists",
      "Short dish videos",
      "Star ratings from guests",
    ],
    cta: "Ask for early access",
    demo: "menu",
    demoCaption: "Sample menu item. Change the language as a guest would.",
    pitch: "Turn a paper menu into one that guests enjoy opening.",
    image: "/media/menu.jpg",
    imageAlt: "A phone showing a colourful restaurant menu at sunset",
    film: "/media/menu.mp4",
    screenShape: "phone",
    screens: [
      { src: "/media/screens/menu-sq0.jpg", alt: "Menu categories with dish pictures in Albanian", caption: "Dishes people can see, not just read" },
      { src: "/media/screens/menu-list.jpg", alt: "A guest's list with two dishes and a total", caption: "A list to show the waiter" },
      { src: "/media/screens/menu-ask.jpg", alt: "The menu suggests vegetarian dishes in a chat", caption: "Guests ask, the menu suggests" },
    ],
    liveExamples: [
      {
        name: "QR Menu Studio",
        description: "One café menu in three styles: Minimal, Bold and Cozy. Switch the style and see the whole menu change.",
        href: "https://qr-menu-studio-manu.sublimejive4.chatgpt.site/",
      },
      {
        name: "Hotspot Durrës menu",
        description: "A bar menu with drinks, coffee, small plates and desserts, in English, Albanian, Italian and German.",
        href: "https://hotspot-durres-menu.sublimejive4.chatgpt.site/",
      },
    ],
  },
  {
    slug: "albania-homes",
    name: "Albania Homes",
    audience: "Brokers and home buyers in Albania",
    status: "In development",
    summary: "Property search where AI fills in the listing and buyers just ask.",
    description:
      "Brokers paste a listing and AI pulls out the details. Buyers describe the home they want in a chat to find a match.",
    features: [
      "Listing details extracted from pasted text",
      "Search by conversation",
      "Map and list views",
      "Albanian and English",
    ],
    cta: "Ask about Albania Homes",
    demo: "homes",
    demoCaption: "Sample listings. Choose a request to see the matches.",
    pitch: "Help buyers find the right home, and reach you in one tap.",
    image: "/media/homes.jpg",
    imageAlt: "A property search website above a coastal town",
    film: "/media/homes.mp4",
    screenShape: "desktop",
    screens: [
      { src: "/media/screens/homes-desk.jpg", alt: "Three sample homes with prices and contact buttons", caption: "Clear listings with direct contact" },
      { src: "/media/screens/homes-search.jpg", alt: "Search results for homes with the word sea", caption: "Results that narrow as you type" },
      { src: "/media/screens/homes-sq.jpg", alt: "The same listings in Albanian", caption: "Albanian and English" },
    ],
  },
  {
    slug: "albania-beaches",
    name: "Albania Beaches",
    audience: "Travellers and tourism businesses",
    status: "In development",
    summary: "Sea, wave and wind conditions for 41 beaches in one place.",
    description:
      "Beach conditions for the Albanian coast, from Velipojë to Ksamil, plus Lake Ohrid: sea and air temperature, waves, wind and a simple swimming status.",
    features: [
      "41 beaches grouped by region",
      "Swimming status for each beach",
      "Next 24 hours, access notes and directions",
      "Map of every beach",
    ],
    cta: "Ask about Albania Beaches",
    demo: "beaches",
    demoCaption: "Sample readings, not live data. Select a beach to compare.",
    pitch: "Know which beach is calm today, before you drive there.",
    image: "/media/beaches.jpg",
    imageAlt: "A phone showing beach conditions in front of a sandy bay",
    film: "/media/beaches.mp4",
    screenShape: "phone",
    screens: [
      { src: "/media/screens/beach-a.jpg", alt: "List of beaches by region with conditions", caption: "Every beach, grouped by region" },
      { src: "/media/screens/beach-b.jpg", alt: "Beach cards with a swimming status each", caption: "A status you understand at a glance" },
      { src: "/media/screens/beach-c.jpg", alt: "Temperature, waves and wind for Dhërmi beach", caption: "Details for each beach" },
    ],
  },
  {
    slug: "bdaybox",
    name: "bdaybox",
    audience: "Anyone planning a celebration",
    status: "In development",
    summary: "Personal birthday surprises with a countdown and a reveal.",
    description:
      "Create a personal surprise page for a birthday or anniversary, share the link, and let hints appear until the reveal.",
    features: ["Photos, video messages and themes", "Countdown with hint messages", "Animated reveal", "One link to share"],
    cta: "Ask about bdaybox",
    demo: "countdown",
    demoCaption: "Sample surprise. Move through the days to see the hints and the reveal.",
    pitch: "Give them a birthday they will talk about for years.",
    image: "/media/bday.jpg",
    imageAlt: "A phone showing a birthday countdown with confetti",
    film: "/media/bday.mp4",
    screenShape: "phone",
    screens: [
      { src: "/media/screens/bday-count.jpg", alt: "A countdown with two hints", caption: "A countdown with hints" },
      { src: "/media/screens/bday-cake.jpg", alt: "A cake with a candle to blow out", caption: "A candle to blow out" },
      { src: "/media/screens/fire12.jpg", alt: "Fireworks with a happy birthday message", caption: "A finale made for them" },
    ],
  },
  {
    slug: "ai-assistant-core",
    name: "AI Assistant Core",
    audience: "Developers",
    status: "Planned",
    summary: "A reusable package to add an AI assistant to any app.",
    description:
      "The building block behind the lab's assistants, planned as an npm package (@manudev/ai-assistant-core) for other developers.",
    features: ["Reusable assistant features", "Planned as an npm package", "Based on the lab's own assistants"],
    cta: "Ask about the package",
    demo: "core",
    demoCaption: "How the package is planned to fit into an app.",
    pitch: "Add an assistant to your app without starting from zero.",
    image: "/media/core.jpg",
    imageAlt: "Diagram of the assistant package between an app and its information",
  },
];
