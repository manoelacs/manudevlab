import type { Metadata } from "next";
import { Suspense } from "react";
import { EmailLink } from "@/components/EmailLink";
import { RequestForm } from "@/components/RequestForm";
import { process } from "@/data/services";

export const metadata: Metadata = {
  title: "How to hire",
  description: "From request to launch in five steps. Get a written scope and price before any work starts.",
};

const questions = [
  {
    q: "How much does it cost?",
    a: "Each project is quoted after the free intro call, because price depends on scope. You receive it in writing before any work starts.",
  },
  { q: "What should I prepare?", a: "A short description of what you need. Links to your current website, menu or app help, if you have them." },
  { q: "Which languages can we work in?", a: "English and Portuguese." },
  { q: "Where are you based?", a: "The work is done remotely, for clients in Europe and Brazil." },
  { q: "Who does the work?", a: "One senior frontend engineer leads each project from the first call to launch." },
];

export default function HirePage() {
  return (
    <>
      <section className="container section page-top">
        <div className="section-head">
          <h1 className="h1">How to hire</h1>
          <p className="lead">Five steps from first message to launch. The intro call is free and without obligation.</p>
        </div>
        <ol className="steps">
          {process.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="band" id="request">
        <div className="container section request-grid">
          <div>
            <h2 className="h2">Request a quote</h2>
            <p className="request-note">
              Fill in the form and your email app opens with the message ready to send. Prefer to write directly?{" "}
              <EmailLink />
            </p>
          </div>
          <Suspense fallback={<div className="request-form" />}>
            <RequestForm />
          </Suspense>
        </div>
      </section>

      <section className="container section">
        <h2 className="h2">Common questions</h2>
        <dl className="faq">
          {questions.map((x) => (
            <div key={x.q}>
              <dt>{x.q}</dt>
              <dd>{x.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
