import Link from "next/link";
import { ProductGrid, ServiceList } from "@/components/Cards";
import { Demo } from "@/components/demos";
import { process } from "@/data/services";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <h1 className="h1">AI assistants, websites and apps for your business.</h1>
            <p className="lead">
              See every service and product, try the examples, and request a quote for the one you need.
            </p>
            <div className="btn-row">
              <Link href="/hire#request" className="btn">
                Request a quote
              </Link>
              <Link href="/services" className="btn btn-outline">
                View services
              </Link>
            </div>
          </div>
          <Demo name="chat" />
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2 className="h2">Services</h2>
          <p>Six ways to work together. Each one has an example you can try.</p>
        </div>
        <ServiceList />
      </section>

      <section className="band">
        <div className="container section">
          <div className="section-head">
            <h2 className="h2">Products</h2>
            <p>Software developed by Manudev Lab. Each product shows its current stage.</p>
          </div>
          <ProductGrid />
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2 className="h2">How to hire</h2>
          <p>You approve the scope and price before any work starts.</p>
        </div>
        <ol className="steps">
          {process.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/hire#request" className="btn">
          Request a quote
        </Link>
      </section>
    </>
  );
}
