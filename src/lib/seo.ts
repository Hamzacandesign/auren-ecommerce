import { catalogue } from "@/data/products";
import type { ImageAsset } from "@/lib/images";

export const siteName = "AUREN Watch Atelier";
export const siteDescription =
  "Discover the Meridian, Atlas and Vesper collections from AUREN Watch Atelier, a fictional house exploring mechanical watch design.";

const brandImage = {
  src: "/images/auren-watch-atelier-social.jpg",
  alt: "AUREN Watch Atelier wordmark beside a Meridian watch on dark stone",
  width: 1200,
  height: 630,
};

function configuredOrigin(): string | undefined {
  const value = import.meta.env["VITE_SITE_URL"];
  if (typeof value !== "string" || !value.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    if (url.protocol === "https:" || url.protocol === "http:") return url.origin;
  } catch {
    // A public origin is optional for local and preview builds.
  }
  return undefined;
}

export function pageHead(
  path: string,
  title: string,
  description: string,
  image: Pick<ImageAsset, "src" | "alt" | "width" | "height"> = brandImage,
) {
  const origin = configuredOrigin();
  const url = origin ? new URL(path, origin).href : undefined;
  const imageUrl = origin ? new URL(image.src, origin).href : undefined;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: imageUrl ? "summary_large_image" : "summary" },
      ...(url ? [{ property: "og:url", content: url }] : []),
      ...(imageUrl
        ? [
            { property: "og:image", content: imageUrl },
            { property: "og:image:alt", content: image.alt },
            { property: "og:image:width", content: String(image.width) },
            { property: "og:image:height", content: String(image.height) },
            { name: "twitter:image", content: imageUrl },
            { name: "twitter:image:alt", content: image.alt },
          ]
        : []),
    ],
    links: url ? [{ rel: "canonical", href: url }] : [],
  };
}

export function crawlerDocument(request: Request): Response | undefined {
  if (request.method !== "GET" && request.method !== "HEAD") return undefined;
  const url = new URL(request.url);
  if (url.pathname !== "/sitemap.xml" && url.pathname !== "/robots.txt") return undefined;

  const canonical = configuredOrigin();
  const origin = canonical ?? url.origin;
  const isSitemap = url.pathname === "/sitemap.xml";
  const routes = [
    "/",
    "/watches",
    "/about",
    "/contact",
    ...catalogue.map((watch) => `/watches/${watch.slug}`),
  ];
  const body = isSitemap
    ? [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...routes.map((path) => `  <url><loc>${new URL(path, origin).href}</loc></url>`),
        "</urlset>",
        "",
      ].join("\n")
    : `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`;

  return new Response(request.method === "HEAD" ? null : body, {
    headers: {
      "content-type": isSitemap ? "application/xml; charset=utf-8" : "text/plain; charset=utf-8",
      "cache-control": canonical ? "public, max-age=3600" : "no-store",
    },
  });
}
