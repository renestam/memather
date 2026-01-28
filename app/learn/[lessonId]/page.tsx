import { notFound } from "next/navigation";
import LessonPageClient from "./LessonPage.client";
import { getLessonById } from "@/lessons/lessons";

export const runtime = "nodejs";

const LessonPage = async ({
  params,
}: {
  params: { lessonId: string };
}) => {
  params = await params;

  const id = params.lessonId;
  const lesson = getLessonById(id);

  if (!lesson) notFound();

  const { default: Content, meta } = await import(
    `@/lessons/${lesson}.mdx`
  );

  return (
    <LessonPageClient>
      <Content />
    </LessonPageClient>
  );
};

export default LessonPage;
