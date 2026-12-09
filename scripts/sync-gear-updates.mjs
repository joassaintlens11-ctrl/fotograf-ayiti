import { createClient } from "@supabase/supabase-js";
import fs from "fs";

// Charge .env si présent
if (fs.existsSync(".env")) {
  const envLines = fs.readFileSync(".env", "utf8").split("\n");
  for (const line of envLines) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
    }
  }
}

const SUPABASE_URL =
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.VITE_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("Manque SUPABASE_URL / VITE_SUPABASE_URL ou clé Supabase.");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const RSS_FEEDS = [
  { url: "https://www.dpreview.com/feeds/news.xml", defaultBrand: "Photo News" },
  { url: "https://petapixel.com/feed/", defaultBrand: "PetaPixel" },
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
    text.includes("capture one")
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
  const match =
    itemXml.match(/<media:content[^>]*url=["']([^"']+)["']/i) ||
    itemXml.match(/<media:thumbnail[^>]*url=["']([^"']+)["']/i) ||
    itemXml.match(/<enclosure[^>]*url=["']([^"']+)["']/i) ||
    itemXml.match(/<img[^>]*src=["']([^"']+)["']/i);
  return match ? match[1] : null;
}

function parseRss(xmlText, defaultBrand) {
  const results = [];
  const items = xmlText.match(/<item[\s\S]*?<\/item>/gi) || [];

  for (const raw of items.slice(0, 10)) {
    const title = decodeHtml(
      raw.match(/<title[\s\S]*?>([\s\S]*?)<\/title>/i)?.[1] || ""
    );
    const source_url =
      decodeHtml(raw.match(/<link[\s\S]*?>([\s\S]*?)<\/link>/i)?.[1] || "") ||
      null;
    const rawDesc = decodeHtml(
      raw.match(/<description[\s\S]*?>([\s\S]*?)<\/description>/i)?.[1] ||
        raw.match(/<content:encoded[\s\S]*?>([\s\S]*?)<\/content:encoded>/i)?.[1] ||
        ""
    );
    const pubRaw = decodeHtml(
      raw.match(/<pubDate[\s\S]*?>([\s\S]*?)<\/pubDate>/i)?.[1] || ""
    );

    if (!title || !rawDesc) continue;

    const summary =
      rawDesc.length > 260 ? `${rawDesc.slice(0, 257).trim()}...` : rawDesc;
    const dateObj = pubRaw ? new Date(pubRaw) : new Date();

    results.push({
      title,
      category: detectCategory(title, summary),
      brand: detectBrand(title, defaultBrand),
      summary,
      image_url: extractImage(raw),
      source_url,
      published_at: Number.isNaN(dateObj.getTime())
        ? new Date().toISOString()
        : dateObj.toISOString(),
    });
  }

  return results;
}

async function main() {
  const collected = [];

  for (const feed of RSS_FEEDS) {
    try {
      const res = await fetch(feed.url, {
        headers: { "User-Agent": "FotografAyitiBot/1.0" },
      });
      if (!res.ok) continue;
      const xml = await res.text();
      collected.push(...parseRss(xml, feed.defaultBrand));
    } catch (err) {
      console.warn(`Flux ignoré (${feed.url}):`, err.message);
    }
  }

  if (collected.length === 0) {
    console.log("Aucun article récupéré.");
    return;
  }

  const { data, error } = await supabase
    .from("gear_updates")
    .upsert(collected, { onConflict: "source_url", ignoreDuplicates: true })
    .select("id");

  if (error) {
    console.error("Erreur insertion Supabase:", error.message);
    process.exit(1);
  }

  console.log(
    `Terminé : ${collected.length} articles analysés, ${data?.length ?? 0} nouveaux ajoutés.`
  );
}

main();
