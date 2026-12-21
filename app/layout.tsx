import type { Metadata } from "next";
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
export const metadata: Metadata = {
  title: "GRID Study Library",
  description:
    "Explore the GRID library of study notes, revision collections and chapter guides.",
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
