import { Suspense } from "react";
import BattlePageManager from "./BattlePageManager";
import LoadingPage from "../loading";

export default function Page() {
  return (
    <main>
      <Suspense fallback={<LoadingPage />}>
        <BattlePageManager />
      </Suspense>
    </main>
  );
}