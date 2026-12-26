import Link from "next/link";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { EmailLink } from "@/components/EmailLink";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">{site.name}</p>
          <p>AI assistants, websites and apps for small businesses and growing teams.</p>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Products">
          <h2>Products</h2>
          <ul>
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`}>{p.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul>
            <li>
              <Link href="/hire">Request a quote</Link>
            </li>
            <li>
              <EmailLink />
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="container footer-legal">
        © 2026 {site.name}. Operated by {site.company}.
      </p>
    </footer>
  );
}
