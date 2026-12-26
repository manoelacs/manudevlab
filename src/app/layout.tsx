import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Manudev Lab | AI assistants, websites and apps",
    template: "%s | Manudev Lab",
  },
  description:
    "AI assistants, websites, web apps and mobile apps for small businesses and growing teams. See examples and request a quote.",
  openGraph: {
    title: "Manudev Lab | AI assistants, websites and apps",
    description: "See every service and product, try the examples, and request a quote.",
    url: site.url,
    siteName: site.name,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
