// Reusable scraping functions
// Note: for simplicity, we use Node 18+ native fetch; HTML parsing (cheerio, etc.) can be added later

export async function fetchHtml(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: { "user-agent": "seekar-scraper/0.1" },
  });
  if (!res.ok)
    throw new Error(`Failed to fetch ${url}: ${res.status} ${res.statusText}`);
  return await res.text();
}

export function extractTitle(html: string): string | null {
  // Simple <title> extraction (can be replaced with cheerio in the future)
  const m = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  return m?.[1]?.trim() ?? null;
}
