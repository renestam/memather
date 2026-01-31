import { notFound } from "next/navigation";
import LessonPageClient from "./LessonPage.client";
import { getLessonById, LessonMetaEntry } from "@/lessons/lessons";

export const runtime = "nodejs";

const LessonPage = async ({
  params,
}: {
  params: { lessonId: string };
}) => {
  params = await params;

  const id = params.lessonId;
  const lessonPath = getLessonById(id);

  if (!lessonPath) notFound();

  const { default: Content, meta } = await import(
    `@/lessons/${lessonPath}.mdx`
  );

  const metaEntry: LessonMetaEntry = { id, meta };

  return (
    <LessonPageClient metaEntry={metaEntry}>
      <Content />
    </LessonPageClient>
  );
};

export default LessonPage;
