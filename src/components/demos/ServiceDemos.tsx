"use client";

import { useState } from "react";

function Tabs<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly (readonly [T, string])[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="d-tabs" role="group" aria-label={label}>
      {options.map(([id, text]) => (
        <button key={id} type="button" aria-pressed={id === value} onClick={() => onChange(id)}>
          {text}
        </button>
      ))}
    </div>
  );
}

/* ---------- website ---------- */
const siteText = {
  en: {
    menu: ["Menu", "Hours", "Find us"],
    title: "Seafood by the harbour",
    text: "Fresh fish every day, cooked simply over charcoal.",
    cta: "Book a table",
    today: "Open today, 12:00 to 23:00",
    dishes: [
      ["Grilled sea bass", "€18"],
      ["Mussels in white wine", "€12"],
      ["Lemon tart", "€6"],
    ],
  },
  pt: {
    menu: ["Menu", "Horário", "Como chegar"],
    title: "Peixe fresco junto ao porto",
    text: "Peixe fresco todos os dias, grelhado na brasa.",
    cta: "Reservar mesa",
    today: "Aberto hoje, das 12:00 às 23:00",
    dishes: [
      ["Robalo grelhado", "18 €"],
      ["Mexilhões ao vinho branco", "12 €"],
      ["Tarte de limão", "6 €"],
    ],
  },
};

export function WebsiteDemo() {
  const [lang, setLang] = useState<"en" | "pt">("en");
  const t = siteText[lang];
  return (
    <div className="d-card d-site" lang={lang}>
      <div className="d-site-nav">
        <strong>Sample Restaurant</strong>
        <span className="d-site-links">
          {t.menu.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </span>
        <Tabs label="Language" options={[["en", "EN"], ["pt", "PT"]] as const} value={lang} onChange={setLang} />
      </div>
      <div className="d-site-hero">
        <p className="d-site-title">{t.title}</p>
        <p>{t.text}</p>
        <span className="d-site-cta">{t.cta}</span>
      </div>
      <p className="d-site-open">{t.today}</p>
      <ul className="d-rows">
        {t.dishes.map(([name, price]) => (
          <li key={name}>
            <span>{name}</span>
            <span>{price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- dashboard ---------- */
type Booking = { guest: string; unit: string; dates: string; status: "Confirmed" | "Pending" };
const initialBookings: Booking[] = [
  { guest: "Guest A", unit: "Apartment 1", dates: "3 to 7 May", status: "Confirmed" },
  { guest: "Guest B", unit: "Apartment 2", dates: "4 to 6 May", status: "Pending" },
  { guest: "Guest C", unit: "Studio", dates: "8 to 12 May", status: "Confirmed" },
  { guest: "Guest D", unit: "Apartment 1", dates: "9 to 11 May", status: "Pending" },
];

export function DashboardDemo() {
  const [rows, setRows] = useState(initialBookings);
  const [filter, setFilter] = useState<"All" | Booking["status"]>("All");
  const shown = rows.filter((r) => filter === "All" || r.status === filter);
  const pending = rows.filter((r) => r.status === "Pending").length;

  return (
    <div className="d-card d-dash">
      <div className="d-dash-top">
        <p>
          <strong>Bookings</strong> <span>{pending} pending</span>
        </p>
        <Tabs
          label="Filter bookings"
          options={[["All", "All"], ["Confirmed", "Confirmed"], ["Pending", "Pending"]] as const}
          value={filter}
          onChange={setFilter}
        />
      </div>
      <ul className="d-bookings">
        {shown.map((r) => (
          <li key={r.guest}>
            <span>
              <strong>{r.guest}</strong>
              <br />
              {r.unit}, {r.dates}
            </span>
            {r.status === "Pending" ? (
              <button
                type="button"
                className="d-action"
                aria-label={`Confirm ${r.guest}`}
                onClick={() => setRows(rows.map((x) => (x.guest === r.guest ? { ...x, status: "Confirmed" } : x)))}
              >
                Confirm
              </button>
            ) : (
              <span className="d-ok">Confirmed</span>
            )}
          </li>
        ))}
        {shown.length === 0 ? <li>No bookings here.</li> : null}
      </ul>
    </div>
  );
}

/* ---------- mobile ---------- */
const classes = [
  { name: "Morning yoga", time: "08:00", places: 4 },
  { name: "Pilates", time: "12:30", places: 2 },
  { name: "Strength", time: "18:00", places: 6 },
];

export function MobileDemo() {
  const [picked, setPicked] = useState(0);
  const [reserved, setReserved] = useState<number[]>([]);
  const isReserved = reserved.includes(picked);
  return (
    <div className="d-phone">
      <p className="d-phone-title">Classes today</p>
      <div className="d-phone-list" role="group" aria-label="Choose a class">
        {classes.map((c, i) => (
          <button key={c.name} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>
            <strong>{c.name}</strong>
            <span>
              {c.time}, {c.places - (reserved.includes(i) ? 1 : 0)} places left
            </span>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="d-phone-cta"
        onClick={() => setReserved(isReserved ? reserved.filter((x) => x !== picked) : [...reserved, picked])}
      >
        {isReserved ? "Cancel my place" : `Reserve ${classes[picked].name}`}
      </button>
    </div>
  );
}

/* ---------- component library ---------- */
export function ComponentsDemo() {
  const [variant, setVariant] = useState<"primary" | "secondary">("primary");
  const [state, setState] = useState<"ready" | "loading" | "disabled">("ready");
  return (
    <div className="d-card d-components">
      <div className="d-stage">
        <button
          type="button"
          className={`d-sample d-sample-${variant}`}
          disabled={state !== "ready"}
          aria-busy={state === "loading"}
        >
          {state === "loading" ? "Saving…" : "Save changes"}
        </button>
      </div>
      <div className="d-controls">
        <span>Style</span>
        <Tabs
          label="Style"
          options={[["primary", "Primary"], ["secondary", "Secondary"]] as const}
          value={variant}
          onChange={setVariant}
        />
        <span>State</span>
        <Tabs
          label="State"
          options={[["ready", "Ready"], ["loading", "Loading"], ["disabled", "Disabled"]] as const}
          value={state}
          onChange={setState}
        />
      </div>
      <pre className="d-code">{`<Button variant="${variant}"${state === "ready" ? "" : ` ${state}`}>\n  Save changes\n</Button>`}</pre>
    </div>
  );
}

/* ---------- digital menu ---------- */
const menuText = {
  sq: {
    name: "Mini Byrek (3 copë)",
    text: "Petë shtëpie të mbushura me gjizë me erëza ose spinaq me vaj ulliri.",
    tag: "Vegjetariane",
  },
  en: {
    name: "Mini byrek (3 pieces)",
    text: "Crispy filo pastry filled with seasoned curd cheese, or spinach and olive oil.",
    tag: "Vegetarian",
  },
  it: {
    name: "Mini byrek (3 pezzi)",
    text: "Pasta fillo croccante ripiena di ricotta, o spinaci e olio d'oliva.",
    tag: "Vegetariano",
  },
  de: {
    name: "Mini Byrek (3 Stück)",
    text: "Knuspriger Filoteig, gefüllt mit Hüttenkäse oder Spinat und Olivenöl.",
    tag: "Vegetarisch",
  },
};

export function MenuDemo() {
  const [lang, setLang] = useState<keyof typeof menuText>("en");
  const t = menuText[lang];
  return (
    <div className="d-phone d-menu">
      <Tabs
        label="Menu language"
        options={[["sq", "Shqip"], ["en", "English"], ["it", "Italiano"], ["de", "Deutsch"]] as const}
        value={lang}
        onChange={setLang}
      />
      <svg viewBox="0 0 240 130" className="d-dish" aria-hidden="true">
        <rect width="240" height="130" fill="#0b5d6b" />
        <ellipse cx="120" cy="74" rx="84" ry="38" fill="#fff" />
        <ellipse cx="120" cy="71" rx="66" ry="28" fill="#e6eeef" />
        <path d="M72 78l22-30 20 30z" fill="#e0a13a" />
        <path d="M101 84l22-32 21 32z" fill="#ffc93c" />
        <path d="M131 78l20-28 20 28z" fill="#e0a13a" />
      </svg>
      <div lang={lang} aria-live="polite">
        <p className="d-menu-name">
          <span>{t.name}</span> <span>350 L</span>
        </p>
        <p>{t.text}</p>
        <p className="d-tag">{t.tag}</p>
      </div>
    </div>
  );
}
