import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { BLOG_POSTS } from "./blog";
import { BLOG_ARTICLE_PATH, RETIRED_ROUTE_REDIRECTS } from "./routes";

const root = path.resolve(import.meta.dirname, "../../..");

describe("public snapshots and exact route serving", () => {
  it("preserves the original generic app shell before rendering home, start, and Plus snapshots", () => {
    const source = readFileSync(
      path.join(root, "scripts/build-home.tsx"),
      "utf8"
    );
    expect(source).toContain('writeFile(path.join(output, "app.html"), shell)');
    expect(source).toContain(
      'for (const page of ["home", "start", "plus"] as const)'
    );
    expect(source).toContain(
      'if (page === "home") await writeFile(path.join(output, "index.html"), html)'
    );
    expect(source).toContain("VITE_PLANNER_REVIEW_URL?.trim() || PLANNER_URL");
    expect(source).toMatch(/<a href="\/start"[^>]*>Start Here<\/a>/);
    expect(source).toContain(
      "<GrowthContent page={page} plannerUrl={plannerUrl} />"
    );
    expect(
      source.indexOf('writeFile(path.join(output, "app.html"), shell)')
    ).toBeLessThan(
      source.indexOf('for (const page of ["home", "start", "plus"] as const)')
    );
  });

  it("uses exact static rewrites, supports direct dynamic blog posts, and leaves unmatched paths to the platform 404", () => {
    const config = JSON.parse(
      readFileSync(path.join(root, "vercel.json"), "utf8")
    );
    expect(config.rewrites).toEqual(
      expect.arrayContaining([
        { source: "/instagram", destination: "/instagram.html" },
        { source: "/start", destination: "/start.html" },
        { source: "/exercises", destination: "/library.html" },
        { source: "/cardio", destination: "/cardio.html" },
        {
          source: "/cardio/outdoor-running",
          destination: "/cardio-guides/outdoor-running.html",
        },
        {
          source: BLOG_ARTICLE_PATH,
          destination: "/api/community-article?btbArticleId=:slug",
        },
        {
          source: "/e/barbell-bench-press",
          destination: "/guides/barbell-bench-press.html",
        },
      ])
    );
    expect(
      config.rewrites.some(
        (rewrite: { source: string }) => rewrite.source === "/(.*)"
      )
    ).toBe(false);
    expect(
      config.rewrites.some(
        (rewrite: { source: string }) => rewrite.source === "/cardio/:slug"
      )
    ).toBe(false);

    const discovery = readFileSync(
      path.join(root, "scripts/build-discovery.tsx"),
      "utf8"
    );
    expect(discovery).toContain('path.join(output, "robots.txt")');
    expect(discovery).toContain('path.join(output, "sitemap.xml")');
    expect(discovery).toContain('path.join(output, "route-manifest.json")');
    expect(discovery).toContain('path.join(output, "cardio.html")');
    expect(discovery).toContain("`${BTB_SITE_ORIGIN}/cardio/${exercise.slug}`");
    expect(discovery).toContain("withTrailingSlash([BLOG_ARTICLE_PATH])");
  });

  it("serves every checked-in article snapshot before the existing community-post route", () => {
    const config = JSON.parse(
      readFileSync(path.join(root, "vercel.json"), "utf8")
    );
    const dynamicIndex = config.rewrites.findIndex(
      (item: { source: string }) => item.source === "/blog/:slug"
    );
    expect(dynamicIndex).toBeGreaterThan(-1);
    for (const post of BLOG_POSTS) {
      for (const source of [`/blog/${post.slug}`, `/blog/${post.slug}/`]) {
        const index = config.rewrites.findIndex(
          (item: { source: string }) => item.source === source
        );
        expect(index).toBeGreaterThan(-1);
        expect(index).toBeLessThan(dynamicIndex);
        expect(config.rewrites[index].destination).toBe(
          `/blog-articles/${post.slug}.html`
        );
      }
    }
    expect(
      config.rewrites.findIndex(
        (item: { source: string }) => item.source === "/blog/contribute"
      )
    ).toBeGreaterThan(-1);
    expect(
      config.rewrites.findIndex(
        (item: { source: string }) => item.source === "/blog/contribute"
      )
    ).toBeLessThan(dynamicIndex);
    const discovery = readFileSync(
      path.join(root, "scripts/build-discovery.tsx"),
      "utf8"
    );
    const sitemapSource = discovery.slice(
      discovery.indexOf("const sitemapUrls = ["),
      discovery.indexOf("const sitemap = ")
    );
    for (const privatePath of ["/account", "/saved", "/reset-password"]) {
      expect(sitemapSource).not.toContain(privatePath);
      expect(config.rewrites).toContainEqual({
        source: privatePath,
        destination: "/app.html",
      });
    }
  });

  it("sends every retired URL to its canonical destination with a permanent redirect", () => {
    const config = JSON.parse(
      readFileSync(path.join(root, "vercel.json"), "utf8")
    );
    for (const [route, destination] of Object.entries(
      RETIRED_ROUTE_REDIRECTS
    )) {
      for (const source of [route, `${route}/`]) {
        expect(config.redirects).toContainEqual({
          source,
          destination,
          permanent: true,
        });
        expect(
          config.rewrites.some(
            (rewrite: { source: string }) => rewrite.source === source
          )
        ).toBe(false);
      }
    }
  });
});
