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
  },
];
