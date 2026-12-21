import { gridMetadata } from "../../lib/metadata";
export const metadata = gridMetadata(
  "Study Library | GRID Study Library",
  "Browse GRID study resources by subject, grade and chapter.",
  "library/",
);
import { Suspense } from "react";
import { LibraryView } from "../../components/library-view";
import { summary } from "../../lib/catalog";
export default function LibraryPage() {
  return (
    <Suspense fallback={<main className="page">Loading library…</main>}>
      <LibraryView chapters={summary} />
    </Suspense>
  );
}
