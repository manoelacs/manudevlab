"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { contactAddress } from "@/components/EmailLink";
import { products } from "@/data/products";
import { services } from "@/data/services";

const offers = [
  ...services.map((s) => ({ id: s.slug, name: s.title })),
  ...products.map((p) => ({ id: p.slug, name: p.name })),
];

/** Opens the visitor's email app with the request filled in; the site itself stores and sends nothing. */
export function RequestForm() {
  const wanted = useSearchParams().get("for");
  const preset = offers.some((o) => o.id === wanted) ? wanted! : "";
  const [prepared, setPrepared] = useState<{ body: string; address: string } | null>(null);
  const [copied, setCopied] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const offer = offers.find((o) => o.id === get("offer"))?.name ?? "Not sure yet";
    const body = [
      `Interested in: ${offer}`,
      `Name: ${get("name")}`,
      get("business") ? `Business: ${get("business")}` : false,
      get("when") ? `Timing: ${get("when")}` : false,
      "",
      get("message"),
    ]
      .filter((l) => l !== false)
      .join("\n");
    const address = contactAddress();
    setPrepared({ body, address });
    setCopied(false);
    window.location.href = `mailto:${address}?subject=${encodeURIComponent(`Project request: ${offer}`)}&body=${encodeURIComponent(body)}`;
  }

  async function copy() {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.body);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form className="request-form" onSubmit={submit}>
      <label>
        Service or product
        <select name="offer" defaultValue={preset} key={preset}>
          <option value="">Not sure yet</option>
          <optgroup label="Services">
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </optgroup>
          <optgroup label="Products">
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </optgroup>
        </select>
      </label>
      <div className="form-pair">
        <label>
          Your name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Business (optional)
          <input name="business" autoComplete="organization" />
        </label>
      </div>
      <label>
        When do you need it? (optional)
        <input name="when" />
      </label>
      <label>
        What do you need?
        <textarea name="message" rows={5} required />
      </label>
      <button className="btn" type="submit">
        Prepare email
      </button>
      {prepared ? (
        <div className="form-result" role="status">
          <p>
            Your email app should now be open. If it is not, copy the request and send it to{" "}
            <a href={`mailto:${prepared.address}`}>{prepared.address}</a>.
          </p>
          <pre>{prepared.body}</pre>
          <button type="button" className="btn btn-outline btn-sm" onClick={copy}>
            {copied ? "Copied" : "Copy request"}
          </button>
        </div>
      ) : null}
    </form>
  );
}
