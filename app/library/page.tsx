import { gridMetadata } from "../../lib/metadata";
export const metadata = gridMetadata(
  "Study Library | GRID Study Library",
  "Browse GRID study resources by subject, grade and chapter.",
  "library/",
);

import { LibraryView } from "../../components/library-view";
import { summary } from "../../lib/catalog";
export default function LibraryPage() {
  return <LibraryView chapters={summary} />;
}
