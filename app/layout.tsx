import { homeMetadata, SITE_URL } from "../lib/metadata";
import localFont from "next/font/local";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/newsreader/400.css";
import "@fontsource/manrope/400.css";
import "@fontsource/ibm-plex-mono/400.css";
import "katex/dist/katex.min.css";
import "./globals.css";
import "./study-surfaces.css";
import { Shell } from "../components/shell";
import { themeBootstrap } from "../lib/apply-theme";

// Preload the default reading and display faces so text does not move after
// the first paint. Next includes the files in the static export.
const gridSans = localFont({
  variable: "--grid-sans",
  display: "swap",
  src: [
    {
      path: "../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-400-normal.woff2",
      weight: "400",
    },
    {
      path: "../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff2",
      weight: "500",
    },
    {
      path: "../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-600-normal.woff2",
      weight: "600",
    },
    {
      path: "../node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2",
      weight: "700",
    },
  ],
});
const gridDisplay = localFont({
  variable: "--grid-display",
  display: "swap",
  src: [
    {
      path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff2",
      weight: "600",
    },
    {
      path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2",
      weight: "700",
    },
  ],
});
export const metadata = {
  ...homeMetadata,
  metadataBase: new URL(SITE_URL),
  applicationName: "GRID Study Library",
  authors: [{ name: "GRID" }],
  keywords: [
    "GRID",
    "study notes",
    "revision",
    "school library",
    "chapter notes",
    "exam preparation",
    "study resources",
  ],
  robots: { index: true, follow: true },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${gridSans.variable} ${gridDisplay.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap() }} />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
