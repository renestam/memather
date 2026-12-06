import type { Metadata } from "next";
import { Suspense } from "react";
import BattlePageManager from "./PageManager";
import LoadingPage from "../loading";
import { generateProblems } from "@/utils/generateProblems";

export const metadata: Metadata = {
  title: "1v1 Math Battles",
  description: "Put your mental math skills to the test in real-time 1v1 Survival and Quickfire battles against players around the world on MeMather.",
  alternates: {
    canonical: "/battle",
  },
};

export default function Page() {
  console.log(generateProblems(null, null, null, 2));
  return (
    <main>
      <Suspense fallback={<LoadingPage />}>
        <BattlePageManager />
      </Suspense>
    </main>
  );
}