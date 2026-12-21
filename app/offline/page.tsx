import { gridMetadata } from "../../lib/metadata";
export const metadata = gridMetadata(
  "Offline Library | GRID Study Library",
  "Access chapters saved for offline study in the GRID Study Library.",
  "offline/",
);
import { OfflineView } from "../../components/offline-view";
import { summary } from "../../lib/catalog";
export default function Page() {
  return <OfflineView chapters={summary} />;
}
