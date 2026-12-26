"use client";

import { useState } from "react";

type Turn = { q: string; a: string; handoff?: string };

const scenarios: Record<"cafe" | "host", { name: string; hello: string; turns: Turn[] }> = {
  cafe: {
    name: "Sample Café assistant",
    hello: "Hello! Ask me about our opening hours, menu or tables.",
    turns: [
      { q: "Are you open on Sunday?", a: "Yes, on Sundays we are open from 9:00 to 15:00. The kitchen closes at 14:30." },
      { q: "Tem opções veganas?", a: "Sim! Temos três pratos veganos e leite de aveia para o café. Quer ver o menu?" },
      {
        q: "Can I book for 12 people?",
        a: "For groups over 8, a colleague confirms the table personally. I have passed on your request.",
        handoff: "Sent to the café team: table for 12",
      },
    ],
  },
  host: {
    name: "Sea View 2, guest chat",
    hello: "Welcome! I can help with check-in, Wi-Fi, parking and the area.",
    turns: [
      { q: "How does the elevator work?", a: "Tap the tag on the reader outside to call it, then tap again inside and press 4." },
      { q: "Where can I park?", a: "There is free street parking behind the building. The entrance is on the left side." },
      {
        q: "I want a refund for one night",
        a: "I have passed this to your host, who will reply to you here.",
        handoff: "Host notified: refund request, Sea View 2",
      },
    ],
  },
};

export function ChatDemo({ scenario }: { scenario: "cafe" | "host" }) {
  const s = scenarios[scenario];
  const [picked, setPicked] = useState(0);
  const turn = s.turns[picked];

  return (
    <div className="d-card d-chat">
      <p className="d-bar">{s.name}</p>
      <div className="d-log" aria-live="polite">
        <p className="d-msg">{s.hello}</p>
        <p className="d-msg d-msg-me">{turn.q}</p>
        <p className="d-msg">{turn.a}</p>
        {turn.handoff ? <p className="d-handoff">{turn.handoff}</p> : null}
      </div>
      <div className="d-options" role="group" aria-label="Choose a question">
        {s.turns.map((t, i) => (
          <button key={t.q} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>
            {t.q}
          </button>
        ))}
      </div>
    </div>
  );
}
