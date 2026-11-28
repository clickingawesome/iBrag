import { ButtonLink, Section, Check, Arrow } from "@/components/ui";
import { Logo, SparkRays } from "@/components/Logo";
import { FoundersStrip, Icon, IconTile, MiniVisual, ScoreRing, SparkHeading, Squiggle, type IconName } from "@/components/brand";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Design system v2 (internal)",
  description: "The iBrag design system: Bright Horizons palette, Fraunces and Manrope, the Spark logo, components and usage rules.",
  path: "/design-system",
  noindex: true,
});

const core = [
  { name: "Petrol", token: "petrol", hex: "#193F52", use: "Text, dark surfaces, outlines", dark: true },
  { name: "Teal", token: "teal", hex: "#087F83", use: "Icons, progress, solid secondary buttons", dark: true },
  { name: "Citron", token: "citron", hex: "#D8E975", use: "Primary buttons, highlights, the spark" },
  { name: "Ice Aqua", token: "ice", hex: "#E1EEF0", use: "Soft panels and section bands" },
  { name: "Cool White", token: "snow", hex: "#F6F8F7", use: "Page background" },
];

const support = [
  { name: "Ink", token: "ink", hex: "#102F3D", dark: true },
  { name: "Petrol soft", token: "petrol-soft", hex: "#2C5366", dark: true },
  { name: "Muted", token: "muted", hex: "#506A76", dark: true },
  { name: "Teal deep", token: "teal-deep", hex: "#07666A", dark: true },
  { name: "Teal tint", token: "teal-tint", hex: "#D6F0F0" },
  { name: "Citron deep", token: "citron-deep", hex: "#C6DB56" },
  { name: "Citron soft", token: "citron-soft", hex: "#F2F7CB" },
  { name: "Ice deep", token: "ice-deep", hex: "#B5D8DC" },
  { name: "Line", token: "line", hex: "#CADDE0" },
];

const feedback = [
  { name: "Success", text: "text-success", bg: "bg-success-soft", sample: "Complete" },
  { name: "Info", text: "text-info", bg: "bg-info-soft", sample: "In progress" },
  { name: "Warning", text: "text-warning", bg: "bg-warning-soft", sample: "Needs proof" },
  { name: "Error", text: "text-danger", bg: "bg-danger-soft", sample: "Numbers don't add up" },
];

const contrast = [
  ["Petrol on Cool White", "10.5:1", "Body and headings"],
  ["Petrol on Citron", "8.4:1", "Primary buttons, highlights"],
  ["White on Petrol", "11.2:1", "Dark bands"],
  ["Citron on Petrol", "8.4:1", "Stat figures, eyebrows on dark"],
  ["Teal deep on White", "6.7:1", "Links and eyebrows"],
  ["White on Teal", "4.8:1", "Solid teal buttons"],
  ["Teal on Ice Aqua", "4.0:1", "Fails for normal text. Icons only."],
  ["Citron on White", "1.3:1", "Never text. Decoration only."],
];

const icons: IconName[] = ["target", "doc", "bars", "calendar", "know", "present", "found", "connect", "win", "grow", "play", "cap", "flag", "star", "people", "coins", "bolt", "clipboard", "crown"];

function Block({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line py-12">
      <h2 className="text-3xl font-semibold">{title}</h2>
      {intro ? <p className="mt-2 max-w-3xl text-petrol-soft">{intro}</p> : null}
      <div className="mt-8">{children}</div>
    </section>
  );
}

const toc = [
  ["principles", "Principles"],
  ["logo", "Logo"],
  ["color", "Color"],
  ["type", "Type"],
  ["marks", "Brand marks"],
  ["buttons", "Buttons"],
  ["cards", "Cards"],
  ["data", "Product visuals"],
  ["icons", "Icons"],
  ["layout", "Layout"],
  ["voice", "Voice"],
];

export default function DesignSystem() {
  return (
    <Section tone="white">
      <p className="eyebrow">Internal · not indexed</p>
      <SparkHeading as="h1" className="mt-3 text-5xl font-semibold sm:text-6xl">
        iBrag design system
      </SparkHeading>
      <p className="mt-5 max-w-3xl text-lg text-petrol-soft">
        Version 2. One system for the marketing site and the product, built from the approved homepage concepts, the Bright Horizons palette, the
        Fraunces and Manrope pairing and the Spark logo. Everything on this page is the live component, not a picture of it.
      </p>
      <nav aria-label="Sections" className="mt-8 flex flex-wrap gap-2">
        {toc.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="rounded-full bg-ice px-4 py-2 text-sm font-extrabold hover:bg-teal-tint">
            {label}
          </a>
        ))}
      </nav>

      <div className="mt-12">
        <Block id="principles" title="Principles">
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Receipts, not claims", "Show the proof. A number, a date, a link. Sample data is always labelled as a sample."],
              ["Human first", "Real photos of real people. Plain words. We say the hard part out loud."],
              ["Bright, not loud", "Lots of white and ice. Citron is a highlighter, used once or twice per screen."],
              ["Easy for everyone", "WCAG 2.2 AA contrast, 44px touch targets, visible focus, meaning never carried by color alone."],
            ].map(([t, b]) => (
              <li key={t} className="card p-5">
                <p className="font-display text-xl font-semibold">{t}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block
          id="logo"
          title="Logo"
          intro="The Spark logo, drawn from the production vector package. Size it by height and let the width follow. Keep clear space equal to the height of the letter i on every side. Minimum height 28px."
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {(
              [
                ["primary", "bg-ice", "Primary · light surfaces"],
                ["reversed", "bg-petrol", "Reversed · petrol or dark teal"],
                ["petrol", "bg-white ring-1 ring-line", "One color · petrol"],
                ["white", "bg-petrol", "One color · white"],
              ] as const
            ).map(([tone, bg, label]) => (
              <figure key={tone} className={`rounded-2xl p-6 ${bg}`}>
                <div className="grid h-28 place-items-center">
                  <Logo tone={tone} className="h-20" title={`iBrag logo, ${label}`} />
                </div>
                <figcaption className={`mt-3 text-xs font-bold ${bg.includes("petrol") ? "text-white/80" : "text-muted"}`}>{label}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted">
            Don&apos;t stretch it, recolor it, rearrange the rays, set it on photos, or retype it in Fraunces. Files:{" "}
            <a className="font-bold text-teal-deep underline" href="/brand/ibrag-spark-primary.svg">primary SVG</a>,{" "}
            <a className="font-bold text-teal-deep underline" href="/brand/ibrag-spark-reversed.svg">reversed SVG</a>,{" "}
            <a className="font-bold text-teal-deep underline" href="/brand/ibrag-spark-icon.svg">icon SVG</a>.
          </p>
        </Block>

        <Block id="color" title="Color" intro="Five locked brand colors, a small set of supporting tones, and four feedback pairs. Use the token name in code, never the hex.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {core.map((c) => (
              <div key={c.token} className="overflow-hidden rounded-2xl ring-1 ring-line">
                <div className="h-28" style={{ background: c.hex }} />
                <div className="bg-white p-4">
                  <p className="font-extrabold">{c.name}</p>
                  <p className="text-sm text-muted">
                    <code>{c.token}</code> · {c.hex}
                  </p>
                  <p className="mt-1.5 text-sm text-petrol-soft">{c.use}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
            {support.map((c) => (
              <div key={c.token} className="overflow-hidden rounded-xl ring-1 ring-line">
                <div className="h-14" style={{ background: c.hex }} />
                <p className="bg-white px-2 py-1.5 text-xs font-bold leading-tight">
                  {c.name}
                  <span className="block font-medium text-muted">{c.hex}</span>
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {feedback.map((f) => (
              <span key={f.name} className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-extrabold ${f.bg} ${f.text}`}>
                <span className="h-2 w-2 rounded-full bg-current" />
                {f.name}: {f.sample}
              </span>
            ))}
          </div>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <caption className="mb-2 text-left font-extrabold">Contrast pairs</caption>
              <thead>
                <tr className="border-b border-line text-muted">
                  <th className="py-2 pr-4 font-bold">Pair</th>
                  <th className="py-2 pr-4 font-bold">Ratio</th>
                  <th className="py-2 font-bold">Use</th>
                </tr>
              </thead>
              <tbody>
                {contrast.map(([pair, ratio, use]) => (
                  <tr key={pair} className="border-b border-line/60">
                    <td className="py-2 pr-4 font-bold">{pair}</td>
                    <td className="py-2 pr-4 tabular-nums">{ratio}</td>
                    <td className="py-2 text-petrol-soft">{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Block>

        <Block id="type" title="Type" intro="Fraunces for headlines and names. Manrope for everything you read, tap or count.">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-5">
              <p className="font-display text-6xl font-semibold leading-[1.02]">You earned it. Say it well.</p>
              <p className="text-sm text-muted">Display · Fraunces 600 · 64/1.02 desktop, 46 mobile · h1 only</p>
              <p className="font-display text-4xl font-semibold leading-[1.15]">Built from the hiring side of the desk.</p>
              <p className="text-sm text-muted">Section heading · Fraunces 600 · 36 to 42/1.15</p>
              <p className="font-display text-2xl font-semibold">Know the questions before they ask them</p>
              <p className="text-sm text-muted">Card title · Fraunces 600 · 20 to 24</p>
            </div>
            <div className="space-y-5">
              <p className="eyebrow">Simple, honest pricing</p>
              <p className="text-sm text-muted">Eyebrow · Manrope 800 · 12.5 · 0.13em caps · teal deep</p>
              <p className="text-lg leading-relaxed text-petrol-soft">
                Job hunting is hard, and you shouldn&apos;t have to guess what hiring managers want.
              </p>
              <p className="text-sm text-muted">Lead · Manrope 400 to 500 · 18/1.6</p>
              <p>Body copy is 16px with a 1.65 line height. Bold key phrases with weight 800, not color.</p>
              <p className="text-sm text-muted">Body · Manrope 400 · 16/1.65 · Small 14 · never below 12</p>
              <p className="text-5xl font-extrabold tabular-nums tracking-tight">$249</p>
              <p className="text-sm text-muted">Numbers · Manrope 800, tabular. Stat figures on dark bands use Fraunces in citron.</p>
            </div>
          </div>
        </Block>

        <Block id="marks" title="Brand marks" intro="Three small gestures carry the brand between logo and layout. Use one per section at most.">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="card p-6">
              <SparkHeading className="text-3xl font-semibold">How it works.</SparkHeading>
              <p className="mt-4 text-sm text-muted">
                <strong className="text-petrol">Spark rays.</strong> The four rays from the logo, off the top-right of a headline. Citron on dark,
                citron deep on light. Decoration only.
              </p>
            </div>
            <div className="card p-6">
              <p className="font-display text-2xl font-semibold leading-snug">
                Stand out <span className="highlight">with receipts, not claims.</span>
              </p>
              <p className="mt-4 text-sm text-muted">
                <strong className="text-petrol">Highlight.</strong> A citron marker behind the one phrase that matters. Once per page.
              </p>
            </div>
            <div className="card p-6">
              <p className="font-display text-2xl font-semibold">Nicole Irmo</p>
              <Squiggle className="mt-1 w-24" />
              <p className="mt-4 text-sm text-muted">
                <strong className="text-petrol">Underline.</strong> A hand-drawn citron stroke under a name or a closing line.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <FoundersStrip />
          </div>
        </Block>

        <Block id="buttons" title="Buttons" intro="Pills, 44px tall at minimum (52px large), Manrope 800. One primary per view. Arrows mean 'go somewhere'.">
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href="#buttons">
              Build your Brag Sheet <Arrow />
            </ButtonLink>
            <ButtonLink href="#buttons" variant="outline">
              See how it works <Arrow />
            </ButtonLink>
            <ButtonLink href="#buttons" variant="teal">
              Save changes
            </ButtonLink>
            <ButtonLink href="#buttons" variant="ghost">
              Skip for now
            </ButtonLink>
            <span className="inline-flex min-h-11 cursor-not-allowed items-center rounded-full bg-[#e8eff0] px-5 text-sm font-extrabold text-[#607986]">Disabled</span>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-petrol p-6">
            <ButtonLink href="#buttons" size="lg">
              Build your Brag Sheet <Arrow />
            </ButtonLink>
            <ButtonLink href="#buttons" variant="light" size="lg">
              Take the free quiz <Arrow />
            </ButtonLink>
          </div>
          <ul className="mt-5 grid gap-x-8 gap-y-1 text-sm text-petrol-soft md:grid-cols-2">
            <li><strong className="text-petrol">Primary (citron):</strong> the one action we most want. Hover: citron deep.</li>
            <li><strong className="text-petrol">Outline (petrol):</strong> the second choice beside a primary.</li>
            <li><strong className="text-petrol">Teal solid:</strong> product actions like save and continue.</li>
            <li><strong className="text-petrol">Text action:</strong> low-stakes links. Teal deep.</li>
            <li><strong className="text-petrol">On dark:</strong> citron primary plus a white outline.</li>
            <li><strong className="text-petrol">Focus:</strong> 3px petrol ring with a 3px offset, on everything.</li>
          </ul>
        </Block>

        <Block id="cards" title="Cards" intro="White, 16px corners, a hairline in Line and a soft petrol shadow. Big panels and bands use 24px corners. Hover lifts the shadow; it never moves the card.">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="card flex gap-4 p-5">
              <IconTile name="target" />
              <div>
                <p className="font-extrabold">Tool card</p>
                <p className="mt-1 text-sm text-muted">Icon tile, name, one line. Links to the feature.</p>
              </div>
            </div>
            <div className="flex flex-col items-center rounded-2xl bg-ice px-3 py-5 text-center">
              <Icon name="win" className="h-8 w-8 text-teal-deep" />
              <p className="mt-2 font-extrabold">Stage card</p>
              <p className="mt-1 text-sm text-petrol-soft">Ice surface, no border. Joined by teal chevrons.</p>
            </div>
            <div className="card flex gap-4 p-5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-citron font-extrabold">2</span>
              <div>
                <p className="font-extrabold">Step card</p>
                <p className="mt-1 text-sm text-muted">Citron number, bold line, short help text.</p>
              </div>
            </div>
            <div className="rounded-2xl bg-petrol p-6 text-white">
              <p className="font-display text-5xl font-semibold text-citron">412%</p>
              <p className="mt-2 text-white/95">Stat tile. Always with a linked source underneath.</p>
            </div>
            <div className="relative rounded-2xl bg-white p-6 shadow-lift ring-2 ring-teal">
              <span className="absolute -top-3 left-6 rounded-full bg-citron px-3 py-1 text-xs font-extrabold uppercase tracking-wider">Most popular</span>
              <p className="text-xs font-extrabold uppercase tracking-[0.13em] text-teal-deep">Interview Ready</p>
              <p className="mt-3 text-5xl font-extrabold tabular-nums tracking-tight">
                $249 <span className="text-sm font-medium text-muted">one-time</span>
              </p>
              <p className="mt-1 text-sm font-medium text-teal-deep">Featured price card: teal ring, citron badge.</p>
            </div>
            <div className="card flex gap-4 p-5 leading-relaxed">
              <span aria-hidden="true" className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-danger-soft text-xs font-black text-danger">✕</span>
              <p>
                <strong>Desk note.</strong> A real mistake Nicole sees, in her words.
              </p>
            </div>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-petrol-soft">
            <Check className="text-teal" /> Promise row: a teal check on an ice disc, then a plain sentence.
          </p>
        </Block>

        <Block
          id="data"
          title="Product visuals"
          intro="Small drawn previews of the product, built in code so they stay sharp. They always use sample data and say so near the visual."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {(["match", "page", "reel", "dossier", "levels"] as const).map((k) => (
              <div key={k} className="card flex h-40 flex-col p-4">
                <p className="text-sm font-extrabold capitalize">{k}</p>
                <MiniVisual kind={k} />
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <ScoreRing value={82} size={88} />
            <div className="w-64">
              <div className="flex justify-between text-sm font-extrabold">
                <span>Must-haves found</span>
                <span>5 of 6</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ice">
                <div className="h-full w-5/6 rounded-full bg-teal" />
              </div>
              <p className="mt-2 text-sm text-muted">Progress always carries a number in text, not only a bar.</p>
            </div>
          </div>
        </Block>

        <Block id="icons" title="Icons" intro="One line set: 24px grid, 1.8px stroke, round caps and joins. Teal on white, teal deep on ice, petrol on citron.">
          <ul className="grid grid-cols-4 gap-3 sm:grid-cols-7 lg:grid-cols-10">
            {icons.map((n) => (
              <li key={n} className="flex flex-col items-center gap-1.5 rounded-xl bg-snow py-3 ring-1 ring-line">
                <Icon name={n} className="h-7 w-7 text-teal" />
                <span className="text-xs text-muted">{n}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-3 text-sm text-petrol-soft">
            <SparkRays className="h-6 w-7 text-citron-deep" /> The spark rays are a brand mark, not an icon. Don&apos;t use them as a bullet or a button icon.
          </p>
        </Block>

        <Block id="layout" title="Layout">
          <dl className="grid gap-x-10 gap-y-4 text-sm md:grid-cols-2 lg:grid-cols-3">
            {[
              ["Container", "1200px max, 16px gutters on phones, 24px from 640px."],
              ["Spacing scale", "4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96."],
              ["Section rhythm", "64px top and bottom on phones, 96px on desktop. Alternate white and Cool White; one petrol band per page."],
              ["Corners", "Pills for buttons and badges, 12px small tiles, 16px cards, 24px panels and bands."],
              ["Elevation", "Soft: 0 4px 16px petrol at 8%. Lift: 0 12px 32px petrol at 14%. Nothing heavier."],
              ["Breakpoints", "640, 768, 1024, 1280. Rows of cards become two columns, then one. Chevrons hide below 1024."],
              ["Photos", "Warm, natural light, real settings. 24px corners. Founder photos are square with 16px corners."],
              ["Motion", "120 to 260ms, ease-out. Hover changes shadow or color only. Honors reduced-motion."],
              ["Header", "72px, white, sticky. Mega menus on desktop, full-screen drawer below 1024px."],
            ].map(([t, d]) => (
              <div key={t}>
                <dt className="font-extrabold">{t}</dt>
                <dd className="mt-1 text-petrol-soft">{d}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block id="voice" title="Voice">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-success-soft p-6">
              <p className="font-extrabold text-success">Sounds like us</p>
              <ul className="mt-3 space-y-2 text-petrol">
                <li>&ldquo;Job hunting is hard. You shouldn&apos;t have to guess what they want.&rdquo;</li>
                <li>&ldquo;Networking is awkward. Here&apos;s how to do it anyway.&rdquo;</li>
                <li>&ldquo;No trials, no traps, no bots.&rdquo;</li>
              </ul>
            </div>
            <div className="rounded-2xl bg-danger-soft p-6">
              <p className="font-extrabold text-danger">Doesn&apos;t</p>
              <ul className="mt-3 space-y-2 text-petrol">
                <li>&ldquo;Crush your job search and 10x your career!&rdquo;</li>
                <li>&ldquo;Guaranteed interviews in 30 days.&rdquo;</li>
                <li>&ldquo;Only 3 spots left. Act now.&rdquo;</li>
              </ul>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-petrol-soft">
            Warm, specific and grounded. Hopeful without the pep talk. Short sentences at about a sixth-grade reading level. Every brag needs a
            receipt, and we never promise an outcome we can&apos;t control.
          </p>
        </Block>
      </div>
    </Section>
  );
}
