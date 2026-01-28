import { getLessonById, getAllLessonIds } from "@/lib/learnIndex";
import { notFound } from "next/navigation";
import LessonPageClient from "./LessonPage.client";

export const runtime = "nodejs";

export function generateStaticParams() {
  return getAllLessonIds().map((id) => ({ id }));
}

const LessonPage = async ({
  params,
}: {
  params: { id: string };
}) => {
  params = await params;

  const id = params.id;
  const lesson = getLessonById(id);

  if (!lesson) notFound();

  const Content = (await import(
    `@/lessons/${lesson.file}.mdx`
  )).default;

  return (
    <LessonPageClient>
      <Content />
    </LessonPageClient>
  );
};

export default LessonPage;
