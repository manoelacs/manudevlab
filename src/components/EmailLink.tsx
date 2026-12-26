"use client";

import { useState } from "react";

/** The address is assembled only on click, so spam bots can't read it from the page HTML. */
export function contactAddress() {
  return ["hello", "manudevlab.com"].join("@");
}

export function EmailLink({ className = "text-link" }: { className?: string }) {
  const [address, setAddress] = useState<string | null>(null);
  if (address) {
    return (
      <a className={className} href={`mailto:${address}`}>
        {address}
      </a>
    );
  }
  return (
    <button type="button" className={className} onClick={() => setAddress(contactAddress())}>
      Show email address
    </button>
  );
}
