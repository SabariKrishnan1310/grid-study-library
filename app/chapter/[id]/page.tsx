import { gridMetadata } from "../../../lib/metadata";
import { notFound } from "next/navigation";
import { chapters } from "../../../lib/catalog";
import { Reader } from "../../../components/reader";
import { AreaExplorer } from "../../../components/area-explorer";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const chapter = chapters.find((item) => item.id === id);
  if (!chapter) return {};
  return gridMetadata(
    `${chapter.title} | GRID Study Library`,
    `Study ${chapter.title} with GRID's Grade ${chapter.grade} ${chapter.subject} ${chapter.kind || "notes"}. Explore chapter resources and download the editorial PDF.`,
    `chapter/${id}/`,
  );
}
export function generateStaticParams() {
  return chapters.map((c) => ({ id: c.id }));
}
export default async function ChapterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const c = chapters.find((x) => x.id === id);
  if (!c) notFound();
  return (
    <Reader chapter={c}>
      {c.id === "grade-9-perimeter-area-guided-academic" && <AreaExplorer />}
      <div
        className="chapter-content"
        dangerouslySetInnerHTML={{ __html: c.html || "" }}
      />
    </Reader>
  );
}
