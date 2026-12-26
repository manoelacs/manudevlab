import type { Metadata } from "next";
import { ProductGrid } from "@/components/Cards";

export const metadata: Metadata = {
  title: "Products",
  description: "Software developed by Manudev Lab for hosts, restaurants, property, tourism and developers.",
};

export default function ProductsPage() {
  return (
    <section className="container section page-top">
      <div className="section-head">
        <h1 className="h1">Products</h1>
        <p className="lead">Software developed by Manudev Lab. Each product shows its current stage and an example.</p>
      </div>
      <ProductGrid />
    </section>
  );
}
