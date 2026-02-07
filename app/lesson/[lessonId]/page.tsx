import { notFound } from "next/navigation";
import LessonPageClient from "./LessonPage.client";
import { getLessonPathById, getCourseByPath, getNextLessonIdById } from "@/lib/lessons";
import { LessonMetaEntry } from "@/types";

export const runtime = "nodejs";

const LessonPage = async ({
  params,
}: {
  params: { lessonId: string };
}) => {
  params = await params;

  const id = params.lessonId;
  const lessonPath = getLessonPathById(id);
  const course = getCourseByPath(lessonPath);
  const nextId = getNextLessonIdById(id);

  if (!lessonPath) notFound();

  const { default: Content, meta } = await import(
    `@/lessons/${lessonPath}.mdx`
  );

  const metaEntry: LessonMetaEntry = { id, meta, nextId, course };

  return (
    <LessonPageClient metaEntry={metaEntry}>
      <Content />
    </LessonPageClient>
  );
};

export default LessonPage;
