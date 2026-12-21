import { gridMetadata } from "../../lib/metadata";
export const metadata = gridMetadata(
  "Appearance Studio | GRID Study Library",
  "Personalise your GRID reading experience with editorial, Swiss, minimalist and custom styles.",
  "appearance/",
);
import { Appearance } from "../../components/appearance";
export default function Page() {
  return <Appearance />;
}
