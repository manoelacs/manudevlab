import type { DemoKey } from "@/components/demos";

export type Service = {
  slug: string;
  title: string;
  /** One line for lists. */
  summary: string;
  description: string;
  goodFor: string;
  includes: string[];
  examples: string[];
  demo: DemoKey;
  demoCaption: string;
};

/** Everything a client can hire Manudev Lab for. The services pages, home page and request form all read this list. */
export const services: Service[] = [
  {
    slug: "ai-assistants",
    title: "AI assistants & chatbots",
    summary: "Answer customers day and night, on your website or WhatsApp.",
    description:
      "An assistant that replies to your customers using your own information, and passes the conversation to a person when it should not answer alone.",
    goodFor: "Hosts, shops and service businesses",
    includes: [
      "Answers based on the information you provide",
      "Website chat, WhatsApp, or both",
      "Replies in the customer's language",
      "Hand-off to your team for sensitive questions",
    ],
    examples: ["Opening hours and booking questions", "Guest support for rentals", "Product questions in an online shop"],
    demo: "chat",
    demoCaption: "Ask the assistant of a sample café. Choose a question to see how it replies.",
  },
  {
    slug: "websites",
    title: "Websites & landing pages",
    summary: "Fast, bilingual sites that work well on every phone.",
    description:
      "A new website, or a refresh of the one you have: quick to load, clear on a phone and easy to update.",
    goodFor: "Restaurants, cafés and small businesses",
    includes: [
      "Design and build for phone and desktop",
      "One or more languages",
      "Menu, services, location and contact pages",
      "Simple updates after launch",
    ],
    examples: ["Restaurant site with menu", "Landing page for a new service", "Refresh of an outdated website"],
    demo: "website",
    demoCaption: "A sample restaurant website. Switch the language to see the whole page change.",
  },
  {
    slug: "web-apps",
    title: "Web apps & dashboards",
    summary: "Booking systems, client portals and internal tools.",
    description:
      "Software that runs in the browser and replaces spreadsheets and scattered messages, built with React, Next.js, TypeScript and Supabase.",
    goodFor: "Startups and growing teams",
    includes: [
      "Secure sign-in and user roles",
      "Database and admin screens",
      "Online payments where needed",
      "Dashboards for daily work",
    ],
    examples: ["Booking system for apartments", "Client portal", "Internal operations dashboard"],
    demo: "dashboard",
    demoCaption: "A sample bookings dashboard. Filter the list, or confirm a pending request.",
  },
  {
    slug: "mobile-apps",
    title: "Mobile apps",
    summary: "iOS and Android from a single Flutter codebase.",
    description: "One app for iPhone and Android, taken from first prototype to app-store launch.",
    goodFor: "Founders with an app idea",
    includes: [
      "Clickable prototype first",
      "One codebase for iOS and Android",
      "Accounts, data and notifications",
      "App-store submission",
    ],
    examples: ["Class or appointment booking", "Community app", "Companion app for an existing service"],
    demo: "mobile",
    demoCaption: "A sample class-booking app. Pick a class and reserve a place.",
  },
  {
    slug: "frontend-support",
    title: "Senior frontend for your team",
    summary: "Extra senior capacity on a React or Next.js codebase.",
    description:
      "Senior help inside your existing product: new features, design systems, performance work and clean-up.",
    goodFor: "Product teams that need to ship faster",
    includes: [
      "Feature development in your codebase",
      "Design systems and shared components",
      "Performance improvements",
      "Refactoring and clean-up",
    ],
    examples: ["A shared component library", "A slow page made fast", "A feature delivered end to end"],
    demo: "components",
    demoCaption: "A sample component with every state handled. Change the options to test it.",
  },
  {
    slug: "localization",
    title: "Localization for small markets",
    summary: "Products that feel local in the Balkans and Brazil.",
    description:
      "The right languages, and flows that fit how people there actually pay and talk, for products entering smaller markets.",
    goodFor: "Businesses in Albania, the Balkans and Brazil",
    includes: [
      "Multi-language interface and content structure",
      "Local currency, dates and formats",
      "Flows adapted to local payment habits",
      "Language switcher and translated pages",
    ],
    examples: ["Tourist menu in four languages", "Product launch in Albania", "Portuguese version of an app"],
    demo: "menu",
    demoCaption: "A sample menu item. Change the language to see the text and labels adapt.",
  },
];

export const process = [
  { title: "Send a request", text: "Choose a service or product and describe what you need in a few lines." },
  { title: "Free intro call", text: "A short conversation about your goal, and an honest answer on whether it is a good fit." },
  { title: "Plan and quote", text: "You receive a written scope, timeline and price. No work starts before you approve them." },
  { title: "Build", text: "You get regular updates and a preview link to follow and test the work as it grows." },
  { title: "Launch and support", text: "The project goes live, you learn how to use it, and support for fixes continues." },
];
