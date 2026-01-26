import LearningPath from "@/components/LearningPath";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
// import { additionSteps } from "@/lessons/add/steps";
// import Link from "next/link";

const LearnPage = async () => {
  // const steps = await Promise.all(
  //   additionSteps.map(async (load) => {
  //     const mdx = await load();
  //     return {
  //       Component: mdx.default,
  //       meta: mdx.meta,
  //     };
  //   })
  // );

  return <>
      <Navbar />
      <Section className="">
        {/* type selection */}
        <div className="flex gap-5">
          <div>Addition</div>
          <div>Subtraction</div>
          <div>Multiplication</div>
          <div>Division</div>
        </div>

        {/* path */}
        {/* <div className="flex flex-col items-center gap-8">
          {steps.map(({ Component, meta }, idx) => (
            <div key={idx} className="w-full max-w-xl">
              <Link href={meta.link}></Link>
              <Component />
            </div>
          ))}
        </div> */}

        <LearningPath />
      </Section>
    </>;
};

export default LearnPage;
