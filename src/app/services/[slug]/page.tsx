import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OfferPage } from "@/components/OfferPage";
import { services } from "@/data/services";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.description } : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const i = services.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = services[i];
  const next = services[(i + 1) % services.length];
  return (
    <OfferPage
      back={{ href: "/services", label: "All services" }}
      title={s.title}
      audience={s.goodFor}
      pitch={s.pitch}
      description={s.description}
      image={s.image}
      imageAlt={s.imageAlt}
      mediaCaption={`${s.imageCaption} Shown with sample content.`}
      listTitle="What can be included"
      list={s.includes}
      examples={s.examples}
      demo={s.demo}
      demoCaption={s.demoCaption}
      cta="Request a quote"
      requestId={s.slug}
      next={{ href: `/services/${next.slug}`, label: next.title }}
    />
  );
}
