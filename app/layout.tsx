import { homeMetadata, SITE_URL } from "../lib/metadata";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/newsreader/400.css";
import "@fontsource/manrope/400.css";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import { Shell } from "../components/shell";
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
    <html lang="en" suppressHydrationWarning>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
