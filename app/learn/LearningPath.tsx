import { LessonMeta } from "@/lib/learnIndex";
import Link from "next/link";
import { ReactNode } from "react";

const LearningPath = async ({ steps }: { 
    steps: { Component: ReactNode, meta: LessonMeta }[] 
}) => {
    return <>
        <div>This is the Learning Path!</div>
        <div className="flex flex-col items-center gap-8">
          {steps.map(({ Component, meta }, idx) => (
            <div key={idx} className="w-full max-w-xl">
              <Link href={`/learn/${meta.id}`}></Link>
              {Component}
            </div>
          ))}
        </div>
    </>;
}

export default LearningPath;
