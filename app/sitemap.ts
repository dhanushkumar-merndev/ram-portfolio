import type { MetadataRoute } from "next";
import { byCategory, categories, img, siteUrl } from "@/lib/site";

const abs = (src: string) => `${siteUrl}${src}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-10");
  const pages: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified, changeFrequency: "monthly", priority: 1, images: [abs(img("luxury/gallery-dining").src)] },
    { url: `${siteUrl}/about`, lastModified, changeFrequency: "yearly", priority: 0.8, images: [abs(img("luxury/dressing-corner").src)] },
    { url: `${siteUrl}/services`, lastModified, changeFrequency: "yearly", priority: 0.8 },
    { url: `${siteUrl}/portfolio`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/approach`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${siteUrl}/contact`, lastModified, changeFrequency: "yearly", priority: 0.7 },
  ];
  const galleries: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${siteUrl}/portfolio/${c.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
    images: byCategory(c.id).map((m) => abs(m.src)),
  }));
  return [...pages, ...galleries];
}
