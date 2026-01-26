import { additionSteps } from "@/content/addition/steps";
import LessonPageClient from "./ConceptsPage.client";
import { ExerciseParam } from "@/app/practice/config";
import LessonExercisePage from "./ExercisePage";

const LessonPage = async ({
  params,
}: {
  params: { slug: string };
})  => {
  const params = await searchParams;
  
  const meaningfulParams = Object.values(ExerciseParam);
  const hasParams = meaningfulParams.some(key => params?.[key] !== undefined)

  if (hasParams) {
    return <LessonExercisePage />
  }

  const steps = await Promise.all(
    additionSteps.map(async (load) => {
      const mdx = await load();
      return {
        Component: mdx.default,
        meta: mdx.meta,
      };
    })
  );

  return <LessonPageClient />;
};

export default LessonPage;
