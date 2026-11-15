"use client";

import { useState } from "react";
import { ShareButtons } from "./ShareButtons";

export function InviteLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          readOnly
          value={url}
          aria-label="Your invite link"
          className="min-w-0 flex-1 rounded-full bg-snow px-4 py-2.5 text-sm ring-1 ring-line"
          onFocus={(e) => e.currentTarget.select()}
        />
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(url);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            } catch {}
          }}
          className="rounded-full bg-petrol px-5 py-2.5 text-sm font-semibold text-snow hover:bg-petrol-soft"
        >
          {copied ? "Copied" : "Copy link"}
        </button>
      </div>
      <div className="mt-4">
        <ShareButtons url={url} title="I've been using iBrag to get ready for interviews. Here's a free month on me." label="Or share on" />
      </div>
    </div>
  );
}
