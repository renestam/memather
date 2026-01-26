import { getLessonById, getAllLessonIds } from "@/lib/learnIndex";
import { notFound } from "next/navigation";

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
    <article>
      <h1>{lesson.meta.title}</h1>
      <Content />
    </article>
  );
};

export default LessonPage;
