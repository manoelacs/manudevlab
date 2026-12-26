import type { Metadata } from "next";
import { ServiceList } from "@/components/Cards";

export const metadata: Metadata = {
  title: "Services",
  description: "AI assistants, websites, web apps, mobile apps, frontend support and localization, each with an example.",
};

export default function ServicesPage() {
  return (
    <section className="container section page-top">
      <div className="section-head">
        <h1 className="h1">Services</h1>
        <p className="lead">Choose a service to see what is included and try an example.</p>
      </div>
      <ServiceList />
    </section>
  );
}
