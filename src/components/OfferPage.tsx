import Link from "next/link";
import { Demo, type DemoKey } from "@/components/demos";
import { Check } from "@/components/Icons";

type Props = {
  back: { href: string; label: string };
  title: string;
  status?: string;
  audience: string;
  description: string;
  listTitle: string;
  list: string[];
  examples?: string[];
  demo: DemoKey;
  demoCaption: string;
  cta: string;
  requestId: string;
  next: { href: string; label: string };
};

/** Shared layout for one service or one product. */
export function OfferPage(p: Props) {
  return (
    <>
      <section className="container offer-head">
        <Link href={p.back.href} className="text-link">
          {p.back.label}
        </Link>
        <div className="offer-title">
          <h1 className="h1">{p.title}</h1>
          {p.status ? <span className="status">{p.status}</span> : null}
        </div>
        <p className="lead">{p.description}</p>
        <Link href={`/hire?for=${p.requestId}#request`} className="btn">
          {p.cta}
        </Link>
      </section>

      <section className="band">
        <div className="container offer-demo">
          <div className="offer-demo-text">
            <h2 className="h3">See an example</h2>
            <p>{p.demoCaption}</p>
          </div>
          <Demo name={p.demo} />
        </div>
      </section>

      <section className="container offer-details">
        <div>
          <h2 className="h3">{p.listTitle}</h2>
          <ul className="checks">
            {p.list.map((i) => (
              <li key={i}>
                <Check /> {i}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="h3">Made for</h2>
          <p>{p.audience}</p>
          {p.examples ? (
            <>
              <h2 className="h3 offer-sub">What it can be used for</h2>
              <ul className="plain">
                {p.examples.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </section>

      <section className="container offer-end">
        <Link href="/hire" className="text-link">
          How hiring works
        </Link>
        <Link href={p.next.href} className="text-link">
          Next: {p.next.label}
        </Link>
      </section>
    </>
  );
}
