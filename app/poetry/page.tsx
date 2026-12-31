import { PoetryStudio } from "../../components/poetry-studio";
import { gridMetadata } from "../../lib/metadata";
export const metadata = gridMetadata("Poetry Studio | GRID", "Explore poetic devices through interactive annotations.", "poetry/");
export default function PoetryPage() { return <PoetryStudio/>; }
