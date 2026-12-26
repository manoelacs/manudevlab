import Link from "next/link";
import { products } from "@/data/products";
import { services } from "@/data/services";

export function ServiceList() {
  return (
    <ul className="service-list">
      {services.map((s) => (
        <li key={s.slug}>
          <Link href={`/services/${s.slug}`}>
            <h3>{s.title}</h3>
            <p>{s.summary}</p>
            <span className="go">See example</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ProductGrid() {
  return (
    <ul className="product-grid">
      {products.map((p) => (
        <li key={p.slug}>
          <Link href={`/products/${p.slug}`}>
            <span className="status">{p.status}</span>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <span className="product-for">For {p.audience.charAt(0).toLowerCase() + p.audience.slice(1)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
