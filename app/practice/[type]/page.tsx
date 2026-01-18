import Navbar from "@/components/Navbar";
import { additionSteps } from "@/tutorials/addition/steps";

const PracticeExercisePage = async () => {
  const steps = await Promise.all(
    additionSteps.map(async (load) => {
      const mdx = await load();
      return {
        Component: mdx.default,
        meta: mdx.meta,
      };
    })
  );

  return (
    <div>
      <Navbar />

      <div className="min-h-dvh flex flex-col items-center gap-8">
        {steps.map(({ Component, meta }) => (
          <div key={meta.id} className="w-full max-w-xl">
            <Component />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PracticeExercisePage;
