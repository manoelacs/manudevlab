import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OfferPage } from "@/components/OfferPage";
import { products } from "@/data/products";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const i = products.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = products[i];
  const next = products[(i + 1) % products.length];
  return (
    <OfferPage
      back={{ href: "/products", label: "All products" }}
      title={p.name}
      status={p.status}
      audience={p.audience}
      pitch={p.pitch}
      description={p.description}
      image={p.image}
      imageAlt={p.imageAlt}
      film={p.film}
      screens={p.screens}
      screenShape={p.screenShape}
      liveExamples={p.liveExamples}
      mediaCaption={p.film ? `Product screens shown with sample content. Current stage: ${p.status.toLowerCase()}.` : "How the package is planned to work."}
      listTitle={p.status === "Planned" ? "What is planned" : "Features"}
      list={p.features}
      demo={p.demo}
      demoCaption={p.demoCaption}
      cta={p.cta}
      requestId={p.slug}
      next={{ href: `/products/${next.slug}`, label: next.name }}
    />
  );
}
