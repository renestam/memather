import { getLessonPathById, getCourseByPath, getNextLessonIdById, getLessonByPath } from "@/lib/lessons";
import { LessonMetaEntry } from "@/core/types";
import LessonPageClient from "./LessonPage.client";

export const runtime = "nodejs";

const LessonPage = async ({
  params,
}: {
  params: { lessonId: string };
}) => {
  params = await params;

  const id = params.lessonId;
  const path = getLessonPathById(id);
  const nextId = getNextLessonIdById(id);
  const course = getCourseByPath(path);
  const { Content, meta } = await getLessonByPath(path);

  const metaEntry: LessonMetaEntry = { id, meta, nextId, course };

  return (
    <LessonPageClient metaEntry={metaEntry}>
      <Content />
    </LessonPageClient>
  );
};

export default LessonPage;
