"use client";

import { useState } from "react";

/* ---------- property search ---------- */
const homes = [
  { title: "Two-bedroom apartment", place: "Durrës", price: 98000, sea: true, beds: 2 },
  { title: "Studio near the centre", place: "Tirana", price: 76000, sea: false, beds: 1 },
  { title: "Three-bedroom apartment", place: "Vlorë", price: 145000, sea: true, beds: 3 },
];
const asks = [
  { q: "Sea view under €100,000", test: (h: (typeof homes)[number]) => h.sea && h.price < 100000 },
  { q: "At least two bedrooms", test: (h: (typeof homes)[number]) => h.beds >= 2 },
  { q: "Something in Tirana", test: (h: (typeof homes)[number]) => h.place === "Tirana" },
];

export function HomesDemo() {
  const [picked, setPicked] = useState(0);
  const found = homes.filter(asks[picked].test);
  return (
    <div className="d-card d-chat">
      <div className="d-options d-options-top" role="group" aria-label="Choose a request">
        {asks.map((a, i) => (
          <button key={a.q} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>
            {a.q}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p className="d-count">
          {found.length} {found.length === 1 ? "match" : "matches"}
        </p>
        <ul className="d-bookings">
          {found.map((h) => (
            <li key={h.title}>
              <span>
                <strong>{h.title}</strong>
                <br />
                {h.place}
                {h.sea ? ", sea view" : ""}
              </span>
              <strong>€{h.price.toLocaleString("en-GB")}</strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- beaches ---------- */
const beaches = [
  { name: "Dhërmi", status: "Calm", tone: "good", sea: "24 °C", waves: "0.2 m", wind: "9 km/h" },
  { name: "Ksamil", status: "Swimming conditions", tone: "good", sea: "25 °C", waves: "0.4 m", wind: "14 km/h" },
  { name: "Velipojë", status: "Medium hazard", tone: "warn", sea: "23 °C", waves: "1.1 m", wind: "28 km/h" },
];

export function BeachesDemo() {
  const [picked, setPicked] = useState(0);
  const b = beaches[picked];
  return (
    <div className="d-card d-chat">
      <div className="d-options d-options-top" role="group" aria-label="Choose a beach">
        {beaches.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>
            {x.name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p className={`d-beach d-beach-${b.tone}`}>{b.status}</p>
        <dl className="d-readings">
          <div>
            <dt>Sea</dt>
            <dd>{b.sea}</dd>
          </div>
          <div>
            <dt>Waves</dt>
            <dd>{b.waves}</dd>
          </div>
          <div>
            <dt>Wind</dt>
            <dd>{b.wind}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/* ---------- countdown ---------- */
const days = [
  { left: "3 days left", text: "First hint: bring comfortable shoes." },
  { left: "1 day left", text: "Second hint: it starts at sunset." },
  { left: "Today", text: "Happy birthday! We are all meeting for dinner by the sea." },
];

export function CountdownDemo() {
  const [day, setDay] = useState(0);
  return (
    <div className="d-card d-countdown" data-reveal={day === 2}>
      <div aria-live="polite">
        <p className="d-countdown-left">{days[day].left}</p>
        <p>{days[day].text}</p>
      </div>
      <div className="d-options" role="group" aria-label="Choose a day">
        {days.map((d, i) => (
          <button key={d.left} type="button" aria-pressed={i === day} onClick={() => setDay(i)}>
            {d.left}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- assistant core ---------- */
export function CoreDemo() {
  return (
    <ol className="d-card d-core">
      <li>
        <strong>Your app</strong>
        Website, dashboard or mobile app
      </li>
      <li className="d-core-main">
        <strong>AI Assistant Core</strong>
        Conversation, answers and hand-off
      </li>
      <li>
        <strong>Your information</strong>
        Guides, products and policies
      </li>
    </ol>
  );
}
