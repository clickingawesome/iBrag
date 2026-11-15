"use client";

import { useState } from "react";

export function ShareButtons({ url, title, label = "Share" }: { url: string; title: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { name: "Email", href: `mailto:?subject=${t}&body=${t}%0A%0A${u}` },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked; the URL is still visible in the address bar */
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold text-petrol">{label}</span>
      {links.map((l) => (
        <a
          key={l.name}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-petrol ring-1 ring-line hover:ring-petrol/30"
        >
          {l.name}
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-petrol ring-1 ring-line hover:ring-petrol/30"
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
