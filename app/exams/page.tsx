import { Exams } from "../../components/exams";
import { summary, official } from "../../lib/catalog";
export default function Page() {
  return <Exams chapters={summary} official={official} />;
}
