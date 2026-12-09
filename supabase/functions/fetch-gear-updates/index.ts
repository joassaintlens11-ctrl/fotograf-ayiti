import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const RSS_FEEDS = [
  {
    url: "https://www.dpreview.com/feeds/news.xml",
    defaultBrand: "Photo News",
  },
  {
    url: "https://petapixel.com/feed/",
    defaultBrand: "PetaPixel",
  },
];

function decodeHtml(str = "") {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function detectCategory(title = "", summary = "") {
  const text = `${title} ${summary}`.toLowerCase();
  if (
    text.includes("firmware") ||
    text.includes("update") ||
    text.includes("mise à jour") ||
    text.includes("lightroom") ||
    text.includes("capture one") ||
    text.includes("app ")
  ) {
    return "Mise à jour";
  }
  return "Nouvel appareil";
}

function detectBrand(title = "", fallback = "Photo") {
  const brands = [
    "Canon",
    "Sony",
    "Nikon",
    "Fujifilm",
    "Panasonic",
    "OM System",
    "Leica",
    "Sigma",
    "Tamron",
    "Godox",
    "DJI",
    "Adobe",
  ];
  const found = brands.find((b) =>
    title.toLowerCase().includes(b.toLowerCase())
  );
  return found || fallback;
}

function extractImage(itemXml = "") {
  const mediaMatch =
    itemXml.match(/<media:content[^>]*url=["']([^"']+)["']/i) ||
    itemXml.match(/<media:thumbnail[^>]*url=["']([^"']+)["']/i) ||
    itemXml.match(/<enclosure[^>]*url=["']([^"']+)["']/i) ||
    itemXml.match(/<img[^>]*src=["']([^"']+)["']/i);
  return mediaMatch ? mediaMatch[1] : null;
}

function parseRssItems(xmlText: string, defaultBrand: string) {
  const items: Array<{
    title: string;
    category: string;
    brand: string;
    summary: string;
    image_url: string | null;
    source_url: string | null;
    published_at: string;
  }> = [];

  const itemMatches = xmlText.match(/<item[\s\S]*?<\/item>/gi) || [];

  for (const rawItem of itemMatches.slice(0, 10)) {
    const titleMatch = rawItem.match(/<title[\s\S]*?>([\s\S]*?)<\/title>/i);
    const linkMatch = rawItem.match(/<link[\s\S]*?>([\s\S]*?)<\/link>/i);
    const descMatch =
      rawItem.match(/<description[\s\S]*?>([\s\S]*?)<\/description>/i) ||
      rawItem.match(/<content:encoded[\s\S]*?>([\s\S]*?)<\/content:encoded>/i);
    const pubDateMatch = rawItem.match(/<pubDate[\s\S]*?>([\s\S]*?)<\/pubDate>/i);

    const title = decodeHtml(titleMatch?.[1] || "");
    const sourceUrl = decodeHtml(linkMatch?.[1] || "") || null;
    const cleanDesc = decodeHtml(descMatch?.[1] || "");

    if (!title || !cleanDesc) continue;

    const summary =
      cleanDesc.length > 260 ? `${cleanDesc.slice(0, 257).trim()}...` : cleanDesc;

    const parsedDate = pubDateMatch?.[1]
      ? new Date(decodeHtml(pubDateMatch[1]))
      : new Date();

    items.push({
      title,
      category: detectCategory(title, summary),
      brand: detectBrand(title, defaultBrand),
      summary,
      image_url: extractImage(rawItem),
      source_url: sourceUrl,
      published_at: isNaN(parsedDate.getTime())
        ? new Date().toISOString()
        : parsedDate.toISOString(),
    });
  }

  return items;
}

Deno.serve(async () => {
  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const collected: Array<{
      title: string;
      category: string;
      brand: string;
      summary: string;
      image_url: string | null;
      source_url: string | null;
      published_at: string;
    }> = [];

    for (const feed of RSS_FEEDS) {
      try {
        const res = await fetch(feed.url, {
          headers: { "User-Agent": "FotografAyitiBot/1.0" },
        });
        if (!res.ok) continue;
        const xml = await res.text();
        collected.push(...parseRssItems(xml, feed.defaultBrand));
      } catch (_err) {
        // Ignore un flux temporairement indisponible
      }
    }

    if (collected.length === 0) {
      return new Response(
        JSON.stringify({ ok: true, inserted: 0, message: "Aucun article récupéré" }),
        { headers: { "Content-Type": "application/json" } }
      );
    }

    const { data, error } = await supabase
      .from("gear_updates")
      .upsert(collected, {
        onConflict: "source_url",
        ignoreDuplicates: true,
      })
      .select("id");

    if (error) {
      return new Response(JSON.stringify({ ok: false, error: error.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(
      JSON.stringify({
        ok: true,
        fetched: collected.length,
        inserted: data?.length ?? 0,
      }),
      { headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: String(err) }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
});
