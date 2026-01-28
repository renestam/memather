import LearningPath from "@/app/learn/LearningPath";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import { getLessonsInFolder } from "@/lib/learnIndex";

const LearnPage = async () => {
  const loaders = getLessonsInFolder("add");
  console.log(loaders);

  // const steps = await Promise.all(
  //   loaders.map(async (load) => {
  //     const mdx = await load();
  //     return {
  //       Component: mdx.default,
  //       meta: mdx.meta,
  //     };
  //   })
  // );

  return (
    <>
      <Navbar />
      <Section>
        <div className="flex gap-5">
          <div>Addition</div>
          <div>Subtraction</div>
          <div>Multiplication</div>
          <div>Division</div>
        </div>
        {/* <LearningPath steps={steps} /> */}
      </Section>
    </>
  );
};

export default LearnPage;
