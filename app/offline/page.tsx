import { OfflineView } from "../../components/offline-view";
import { summary } from "../../lib/catalog";
export default function Page() {
  return <OfflineView chapters={summary} />;
}
