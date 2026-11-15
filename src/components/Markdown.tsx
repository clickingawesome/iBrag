import Link from "next/link";
import type { ReactNode } from "react";

/** Inline: **bold** and [text](url). */
function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("**")) {
      out.push(<strong key={`${keyBase}-${i++}`}>{tok.slice(2, -2)}</strong>);
    } else {
      const [, label, href] = tok.match(/\[([^\]]+)\]\(([^)]+)\)/) ?? [];
      const external = /^https?:/.test(href);
      out.push(
        external ? (
          <a key={`${keyBase}-${i++}`} href={href} target="_blank" rel="noopener">
            {label}
          </a>
        ) : (
          <Link key={`${keyBase}-${i++}`} href={href}>
            {label}
          </Link>
        ),
      );
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** A tiny, safe renderer for the article markdown we write ourselves. */
export function Markdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\n{2,}/);
  return (
    <div className="prose-ibrag">
      {blocks.map((block, bi) => {
        const lines = block.split("\n");
        if (block.startsWith("### ")) return <h3 key={bi}>{block.slice(4)}</h3>;
        if (block.startsWith("## ")) {
          const text = block.slice(3);
          const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
          return (
            <h2 key={bi} id={id}>
              {text}
            </h2>
          );
        }
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={bi}>
              {lines.map((l, li) => (
                <li key={li}>{inline(l.slice(2), `${bi}-${li}`)}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol key={bi}>
              {lines.map((l, li) => (
                <li key={li}>{inline(l.replace(/^\d+\.\s/, ""), `${bi}-${li}`)}</li>
              ))}
            </ol>
          );
        }
        return <p key={bi}>{inline(lines.join(" "), String(bi))}</p>;
      })}
    </div>
  );
}

/** Extracts H2 headings for a table of contents. */
export function headings(source: string) {
  return source
    .split("\n")
    .filter((l) => l.startsWith("## "))
    .map((l) => {
      const text = l.slice(3);
      return { text, id: text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") };
    });
}
