import type { MetadataRoute } from "next";
import { chapters } from "../lib/catalog";
import { SITE_URL } from "../lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "library/",
    "exams/",
    "practice/",
    "papers/",
    "examination/",
    "flashcards/",
    "grammar/",
    "poetry/",
    "atlas/",
    "lab/",
    "workspace/",
    "production/",
    "studio/",
    "appearance/",
    "offline/",
    ...chapters.map((chapter) => `chapter/${chapter.id}/`),
  ];
  return routes.map((route) => ({ url: new URL(route, SITE_URL).href }));
}
