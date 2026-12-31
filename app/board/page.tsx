import { summary } from "../../lib/catalog";
import { StudyBoard } from "../../components/study-board";

export const metadata = { title: "Personal Study Board | GRID" };
export default function Page() {
  return <StudyBoard chapters={summary} />;
}
