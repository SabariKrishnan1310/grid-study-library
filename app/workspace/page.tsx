import { summary } from "../../lib/catalog";
import { Workspace } from "../../components/workspace";
export const metadata = { title: "Study Command Centre | GRID" };
export default function Page() {
  return <Workspace chapters={summary} />;
}
