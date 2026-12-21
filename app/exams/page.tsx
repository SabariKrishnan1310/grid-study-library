import { gridMetadata } from "../../lib/metadata";
export const metadata = gridMetadata(
  "Exam Lists | GRID Study Library",
  "Explore official GRID revision collections and organise personal examination lists.",
  "exams/",
);
import { Exams } from "../../components/exams";
import { summary, official } from "../../lib/catalog";
export default function Page() {
  return <Exams chapters={summary} official={official} />;
}
