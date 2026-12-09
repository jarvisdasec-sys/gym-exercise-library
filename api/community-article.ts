import { readFile } from "node:fs/promises";
import path from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import { communityArticleStatus } from "../server/communityArticle.js";

export default async function communityArticle(
  req: IncomingMessage & { query?: Record<string, string | string[]> },
  res: ServerResponse
) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res
      .writeHead(405, { Allow: "GET, HEAD", "Cache-Control": "no-store" })
      .end();
    return;
  }
  const id =
    req.query?.btbArticleId ??
    new URL(req.url ?? "/", "http://localhost").searchParams.get(
      "btbArticleId"
    );
  const status = await communityArticleStatus(id);
  try {
    if (status === 503) throw new Error("Community article lookup unavailable");
    const html = await readFile(
      path.join(
        process.cwd(),
        "dist",
        "public",
        status === 404 ? "404.html" : "app.html"
      ),
      "utf8"
    );
    res
      .writeHead(status, {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        ...(status === 404 ? { "X-Robots-Tag": "noindex, nofollow" } : {}),
      })
      .end(req.method === "HEAD" ? undefined : html);
  } catch {
    res
      .writeHead(503, {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "Retry-After": "30",
      })
      .end(
        req.method === "HEAD"
          ? undefined
          : '<!doctype html><html lang="en"><title>Community story unavailable | BTB</title><h1>Community story temporarily unavailable</h1><p>Please try again in a moment, or <a href="/blog">return to the BTB blog</a>.</p></html>'
      );
  }
}
