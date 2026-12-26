import Link from "next/link";
import { Demo, type DemoKey } from "@/components/demos";
import Image from "next/image";
import { Film } from "@/components/Film";
import { Check } from "@/components/Icons";

type Props = {
  back: { href: string; label: string };
  title: string;
  status?: string;
  audience: string;
  pitch: string;
  description: string;
  image: string;
  imageAlt: string;
  mediaCaption: string;
  film?: string;
  screens?: { src: string; alt: string; caption: string }[];
  screenShape?: "phone" | "desktop";
  liveExamples?: { name: string; description: string; href: string }[];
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
        <p className="pitch">{p.pitch}</p>
        <p className="lead">{p.description}</p>
        <Link href={`/hire?for=${p.requestId}#request`} className="btn">
          {p.cta}
        </Link>
      </section>

      <section className="container offer-media">
        {p.film ? (
          <Film src={p.film} poster={p.image} label={p.imageAlt} />
        ) : (
          <Image src={p.image} alt={p.imageAlt} width={1280} height={720} sizes="(max-width: 1160px) 95vw, 1112px" preload />
        )}
        <p className="media-note">{p.mediaCaption}</p>
      </section>

      {p.screens ? (
        <section className="container screens-section">
          <h2 className="h2">Look inside</h2>
          <ul className={`screens screens-${p.screenShape}`}>
            {p.screens.map((s) => (
              <li key={s.src}>
                <div className="screen">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes={p.screenShape === "phone" ? "(max-width: 640px) 70vw, 280px" : "(max-width: 640px) 90vw, 360px"}
                  />
                </div>
                <p>{s.caption}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {p.liveExamples ? (
        <section className="container screens-section">
          <h2 className="h2">Open a live example</h2>
          <p className="media-note">Working demos with sample menus. Each opens in a new tab.</p>
          <ul className="live-examples">
            {p.liveExamples.map((e) => (
              <li key={e.href}>
                <h3 className="h3">{e.name}</h3>
                <p>{e.description}</p>
                <a href={e.href} target="_blank" rel="noreferrer" className="btn btn-outline" aria-label={`Open ${e.name} in a new tab`}>
                  Open the menu
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="band">
        <div className="container offer-demo">
          <div className="offer-demo-text">
            <h2 className="h3">{p.status === "Planned" ? "How it fits" : "Try it yourself"}</h2>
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
