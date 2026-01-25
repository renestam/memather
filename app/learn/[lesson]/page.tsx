import { additionSteps } from "@/content/addition/steps";
import LessonPageClient from "./page.client";

const LessonPage = async () => {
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
