import { Suspense } from "react";
import BattlePageManager from "./PageManager";
import LoadingPage from "../loading";
import { generateProblems } from "@/utils/generateProblems";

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