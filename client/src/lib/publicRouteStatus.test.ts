import { once } from "node:events";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer, type RequestListener } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { createApp } from "../../../server/index";

const knownId = "2e3bcf66-9c4c-4fb1-8bf7-d1ff9d8963db";
const missingId = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const unavailableId = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
const close: (() => Promise<unknown>)[] = [];
let directory: string;
let base: string;

async function listen(listener: RequestListener) {
  const server = createServer(listener).listen(0, "127.0.0.1");
  await once(server, "listening");
  close.push(
    () =>
      new Promise<void>((resolve, reject) => {
        server.close(error => (error ? reject(error) : resolve()));
      })
  );
  const address = server.address();
  if (!address || typeof address === "string")
    throw new Error("No test server address");
  return `http://127.0.0.1:${address.port}`;
}

beforeAll(async () => {
  directory = await mkdtemp(path.join(tmpdir(), "btb-route-test-"));
  const upstream = await listen((req, res) => {
    const url = new URL(req.url!, "http://localhost");
    const condition = url.searchParams.get("id");
    if (
      url.pathname !== "/rest/v1/blog_posts" ||
      req.headers.apikey !== "test-anon-key" ||
      url.searchParams.get("select") !== "id" ||
      url.searchParams.get("limit") !== "1"
    ) {
      res.writeHead(400).end();
    } else if (condition === `eq.${unavailableId}`) {
      res.writeHead(500).end();
    } else {
      res
        .writeHead(200, { "Content-Type": "application/json" })
        .end(
          JSON.stringify(condition === `eq.${knownId}` ? [{ id: knownId }] : [])
        );
    }
  });
  vi.stubEnv("VITE_SUPABASE_URL", upstream);
  vi.stubEnv("VITE_SUPABASE_ANON_KEY", "test-anon-key");
  const files = {
    "app.html": "BTB application shell",
    "404.html": "BTB content not found",
    "editorial.html": "BTB editorial snapshot",
    "route-manifest.json": JSON.stringify({
      snapshotRoutes: { "/blog/editorial": "editorial.html" },
      appRoutes: ["/blog/contribute", "/saved"],
      guideSlugs: [],
      cardioSlugs: [],
    }),
  };
  await Promise.all(
    Object.entries(files).map(([file, content]) =>
      writeFile(path.join(directory, file), content)
    )
  );
  base = await listen(await createApp(directory));
});

afterAll(async () => {
  vi.unstubAllEnvs();
  await Promise.all(close.map(shutdown => shutdown()));
  if (directory) await rm(directory, { recursive: true, force: true });
});

describe("public HTTP route status", () => {
  it.each([
    "/blog/unknown",
    `/blog/${missingId}/`,
    "/blog/extra/path",
    "/unknown",
    "/404",
  ])("serves a non-indexable 404 for %s", async route => {
    const response = await fetch(`${base}${route}`);
    expect(response.status).toBe(404);
    expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(await response.text()).toBe("BTB content not found");
  });

  it.each(["/blog/contribute", "/saved", `/blog/${knownId}/`])(
    "serves the app shell for %s",
    async route => {
      const response = await fetch(`${base}${route}`);
      expect(response.status).toBe(200);
      expect(await response.text()).toBe("BTB application shell");
    }
  );

  it("keeps the checked-in editorial article and distinguishes downtime from a missing story", async () => {
    const editorial = await fetch(`${base}/blog/editorial/`);
    expect(editorial.status).toBe(200);
    expect(await editorial.text()).toBe("BTB editorial snapshot");
    const unavailable = await fetch(`${base}/blog/${unavailableId}`);
    expect(unavailable.status).toBe(503);
    expect(unavailable.headers.get("cache-control")).toBe("no-store");
  });

  it.each([
    ["/app/?from=old", "/start?from=old#btb-app"],
    ["/fitness-calculators/bmi?from=old", "/calculators?from=old#bmi"],
    ["/workouts/today", "/wod"],
    ["/app-features", "/"],
  ])("permanently redirects %s", async (route, destination) => {
    const response = await fetch(`${base}${route}`, { redirect: "manual" });
    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe(destination);
  });
});
