import { gridMetadata } from "../../lib/metadata";
export const metadata = gridMetadata(
  "Homepage Editor | GRID Study Library",
  "Preview and export GRID homepage settings for publication.",
  "studio/",
);
import { HomeEditor } from "../../components/home-editor";
import { homeConfig, chapters } from "../../lib/catalog";
export default function Page() {
  return (
    <HomeEditor
      initial={homeConfig}
      subjects={[...new Set(chapters.map((c) => c.subject))].sort()}
    />
  );
}
