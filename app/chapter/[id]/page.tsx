import { notFound } from "next/navigation";
import { chapters } from "../../../lib/catalog";
import { Reader } from "../../../components/reader";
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
      <div
        className="chapter-content"
        dangerouslySetInnerHTML={{ __html: c.html || "" }}
      />
    </Reader>
  );
}
