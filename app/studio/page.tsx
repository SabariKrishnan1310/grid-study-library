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
