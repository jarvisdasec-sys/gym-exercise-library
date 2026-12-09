import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { build } from "esbuild";
import { BtbLogo } from "../client/src/components/BtbLogo";
import { GrowthContent } from "../client/src/components/GrowthContent";
import {
  APP_STORE_URL,
  BTB_CONTACT,
  GROWTH_META,
  PLANNER_URL,
} from "../client/src/lib/growth";

const output = path.resolve("dist/public");
const PUBLIC_ORIGIN = "https://www.btbfitnessandhealth.com";
const plannerUrl = process.env.VITE_PLANNER_REVIEW_URL?.trim() || PLANNER_URL;
type GrowthPage = keyof typeof GROWTH_META;

// Vite supplies the automatic JSX runtime in the browser. `tsx` evaluates the
// shared component with the classic runtime during this static build, so expose
// React for JSX compiled by that component without changing its client source.
(globalThis as typeof globalThis & { React: typeof React }).React = React;

const escapeAttribute = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

function setMeta(
  html: string,
  attribute: "name" | "property",
  name: string,
  value: string
) {
  const tag = `<meta ${attribute}="${name}" content="${escapeAttribute(value)}" />`;
  const existing = new RegExp(`<meta\\b[^>]*${attribute}="${name}"[^>]*>`, "i");
  return existing.test(html)
    ? html.replace(existing, tag)
    : html.replace("</head>", `${tag}\n</head>`);
}

function withMetadata(shell: string, page: GrowthPage) {
  const metadata = GROWTH_META[page];
  const canonical = `${PUBLIC_ORIGIN}${metadata.path}`;
  let html = shell
    .replace(
      /<title>[^<]*<\/title>/,
      `<title>${escapeAttribute(metadata.title)}</title>`
    )
    .replace(/, maximum-scale=1/g, "")
    .replace(/<link\b[^>]*rel="canonical"[^>]*>/gi, "");

  for (const [attribute, name, value] of [
    ["name", "description", metadata.description],
    ["name", "robots", "index,follow,max-image-preview:large"],
    ["property", "og:type", "website"],
    ["property", "og:site_name", "Build The Body (BTB)"],
    ["property", "og:title", metadata.title],
    ["property", "og:description", metadata.description],
    ["property", "og:url", canonical],
    [
      "property",
      "og:image",
      `${PUBLIC_ORIGIN}/images/site/btb-movement-index-hero.jpg`,
    ],
    [
      "property",
      "og:image:alt",
      "BTB training illustration in a black and neon-green gym",
    ],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", metadata.title],
    ["name", "twitter:description", metadata.description],
    [
      "name",
      "twitter:image",
      `${PUBLIC_ORIGIN}/images/site/btb-movement-index-hero.jpg`,
    ],
  ] as const) {
    html = setMeta(html, attribute, name, value);
  }

  if (page === "home") {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "BTB Fitness & Health",
      url: PUBLIC_ORIGIN,
      description: metadata.description,
      inLanguage: "en",
      publisher: { "@type": "Organization", name: "BTB Fitness & Health", url: PUBLIC_ORIGIN, logo: `${PUBLIC_ORIGIN}/images/site/btb-logo-300.png` },
    };
    html = html.replace("</head>", `<link rel="preload" as="image" href="/images/site/btb-movement-index-hero-optimized.webp" fetchpriority="high" />\n<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll("<", "\\u003c")}</script>\n</head>`);
  }
  if (page === "home" || page === "start") {
    const appData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "BTB Fitness & Health",
      applicationCategory: "HealthApplication",
      operatingSystem: "iOS",
      url: `${PUBLIC_ORIGIN}${metadata.path}`,
      downloadUrl: APP_STORE_URL,
      description: "BTB Fitness & Health app for training, nutrition and recovery plans, with exercise form guides and a free 7-day starter plan.",
      publisher: { "@type": "Organization", name: "BTB Fitness & Health", url: PUBLIC_ORIGIN },
    };
    html = html.replace("</head>", `<script type="application/ld+json">${JSON.stringify(appData).replaceAll("<", "\\u003c")}</script>\n</head>`);
  }
  return html.replace(
    "</head>",
    `<link rel="canonical" href="${canonical}" />\n</head>`
  );
}

function StaticInquiryFallback() {
  return (
    <section id="btb-inquiry" className="growth-section">
      <div className="growth-wrap growth-split">
        <div>
          <p className="growth-kicker">CONTACT BTB / EMAIL DRAFT</p>
          <h2>
            Ask a question.
            <br />
            <em>Keep control of the send.</em>
          </h2>
        </div>
        <div>
          <p className="growth-lead">
            JavaScript adds the inquiry composer. Without it, this link opens a
            message addressed to BTB that you can review and send yourself.
          </p>
          <a
            className="growth-action"
            href={`mailto:${BTB_CONTACT}?subject=BTB%20inquiry`}
          >
            Prepare an email to BTB →
          </a>
        </div>
      </div>
    </section>
  );
}

function StaticPage({ page }: { page: GrowthPage }) {
  return (
    <>
      <header className="no-print sticky top-0 z-40 border-b border-white/10 bg-background/94">
        <nav aria-label="Primary navigation" className="container flex h-16 items-center gap-4 sm:h-[4.5rem]">
          <a href="/" className="shrink-0" aria-label="BTB Build the Body home"><BtbLogo compact /></a>
          <a href="/start" aria-current={page === "start" ? "page" : undefined} className="ml-auto inline-flex min-h-11 items-center text-sm font-semibold text-lime xl:ml-1">Start Here</a>
          <div className="hidden items-center gap-6 text-sm text-white/75 xl:flex">
            <a href="/exercises">Exercises</a>
            <a href="/workouts">Workouts</a>
            <a href="/nutrition">Nutrition</a>
            <a href="/learn">Education</a>
            <a href="/blog">Blog</a>
          </div>
          <details className="relative text-sm text-white/75">
            <summary className="flex min-h-11 cursor-pointer items-center px-2">More</summary>
            <div className="absolute right-0 z-50 grid min-w-48 gap-2 border border-white/15 bg-black p-3 xl:left-0 xl:right-auto">
              <a href="/7-day-starter" className="font-semibold text-lime">Free 7-day plan</a>
              <div className="grid gap-2 xl:hidden">
                <a href="/exercises">Exercises</a><a href="/workouts">Workouts</a><a href="/nutrition">Nutrition</a><a href="/learn">Education</a><a href="/blog">Blog</a>
              </div>
              <a href="/cardio">Cardio</a><a href="/mobility">Mobility &amp; Flow</a><a href="/calculators">Calculators</a><a href="/start#btb-app">App</a><a href="/plus">BTB Plus</a>
            </div>
          </details>
        </nav>
      </header>
      <GrowthContent page={page} plannerUrl={plannerUrl} />
      {page === "start" && <StaticInquiryFallback />}
      <footer className="border-t border-white/10">
        <div className="container flex flex-wrap items-center justify-between gap-4 py-7 text-sm text-white/60">
          <span>BTB Fitness &amp; Health</span>
          <a href="/plus" className="text-lime">
            Help shape BTB Plus
          </a>
        </div>
      </footer>
    </>
  );
}

const shell = await readFile(path.join(output, "index.html"), "utf8");
await build({
  entryPoints: ["client/src/starterTraffic.ts"],
  outdir: path.join(output, "assets/starter-traffic"),
  bundle: true,
  splitting: true,
  format: "esm",
  minify: true,
  define: { "import.meta.env.PROD": "true" },
});
const starterPath = path.join(output, "7-day-starter.html");
const starterHtml = await readFile(starterPath, "utf8");
await writeFile(starterPath, starterHtml.replace("</body>", '<script type="module" src="/assets/starter-traffic/starterTraffic.js"></script></body>'));
if (!shell.includes('<div id="root"></div>')) {
  throw new Error(
    "The app HTML root changed; cannot safely render public pages."
  );
}

// Preserve a generic client shell before any route-specific metadata or markup
// is added. Known application routes use this shell; public snapshots do not.
await writeFile(path.join(output, "app.html"), shell);

for (const page of ["home", "start", "plus"] as const) {
  const markup = renderToStaticMarkup(<StaticPage page={page} />);
  if (/<iframe\b/i.test(markup)) {
    throw new Error(
      "Public growth snapshots must not load third-party players."
    );
  }
  const html = withMetadata(shell, page).replace(
    '<div id="root"></div>',
    `<div id="root">${markup}</div>`
  );
  const file = page === "home" ? "home.html" : `${page}.html`;
  await writeFile(path.join(output, file), html);
  if (page === "home") await writeFile(path.join(output, "index.html"), html);
}

console.log(
  "Generated public home, start, and BTB Plus snapshots with route-specific metadata; no account data is included."
);
