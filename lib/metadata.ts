import type { Metadata } from "next";

export const SITE_URL =
  "https://sabarikrishnan1310.github.io/grid-study-library/";
const SHARE_IMAGE = new URL("grid-share.png", SITE_URL).href;

/** Absolute URLs let social crawlers resolve previews on a GitHub Pages project site. */
export function gridMetadata(
  title: string,
  description: string,
  route = "",
): Metadata {
  const canonical = new URL(route.replace(/^\/+/, ""), SITE_URL).href;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "GRID Study Library",
      title,
      description,
      url: canonical,
      images: [
        {
          url: SHARE_IMAGE,
          width: 1200,
          height: 630,
          alt: "GRID Study Library above a luminous blue horizon. Knowledge is our foundation. Excellence is our standard.",
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        { url: SHARE_IMAGE, alt: "The GRID Study Library space-age identity" },
      ],
    },
  };
}

export const homeMetadata = gridMetadata(
  "GRID Study Library | Knowledge for All",
  "Explore GRID's collection of study notes, chapter guides and revision resources. Search by subject, personalise your reading style and prepare with purpose.",
);
