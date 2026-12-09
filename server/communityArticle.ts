import { isCommunityPostId } from "../shared/communityPostId.js";

/** Only a confirmed empty result is a 404. Don't treat a database outage as a deleted post. */
export async function communityArticleStatus(
  id: unknown
): Promise<200 | 404 | 503> {
  if (!isCommunityPostId(id)) return 404;
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return 503;

  try {
    const endpoint = new URL("/rest/v1/blog_posts", url);
    endpoint.search = new URLSearchParams({
      select: "id",
      id: `eq.${id}`,
      limit: "1",
    }).toString();
    const response = await fetch(endpoint, {
      headers: {
        apikey: key,
        ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}),
      },
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) return 503;
    const posts = await response.json();
    if (!Array.isArray(posts)) return 503;
    if (!posts.length) return 404;
    return posts[0]?.id?.toLowerCase() === id.toLowerCase() ? 200 : 503;
  } catch {
    return 503;
  }
}
