import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { services } from "@/data/services";

const sizes = "(max-width: 640px) 95vw, (max-width: 960px) 47vw, 370px";

export function ServiceList() {
  return (
    <ul className="card-grid">
      {services.map((s) => (
        <li key={s.slug}>
          <Link href={`/services/${s.slug}`}>
            <Image src={s.image} alt="" width={1280} height={720} sizes={sizes} />
            <div className="card-body">
              <h3>{s.title}</h3>
              <p>{s.pitch}</p>
              <span className="go">See example</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ProductGrid() {
  return (
    <ul className="card-grid">
      {products.map((p) => (
        <li key={p.slug}>
          <Link href={`/products/${p.slug}`}>
            <Image src={p.image} alt="" width={1280} height={720} sizes={sizes} />
            <div className="card-body">
              <span className="status">{p.status}</span>
              <h3>{p.name}</h3>
              <p>{p.pitch}</p>
              <span className="go">{p.film ? "Watch it work" : "See the plan"}</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
