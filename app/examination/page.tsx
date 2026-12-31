import { PracticeStudio } from "../../components/practice-studio";
import { gridMetadata } from "../../lib/metadata";

export const metadata = gridMetadata(
  "Examination Hall | GRID Study Library",
  "Sit a timed GRID practice paper, flag questions and review your answers.",
  "examination/",
);

export default function Page() {
  return <PracticeStudio mode="papers" examinationHall />;
}
