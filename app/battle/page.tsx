import { Suspense } from "react";
import BattlePageManager from "./BattlePageManager";

export default function Page() {
  return (
    <main>
      <Suspense fallback={<div className="p-10 text-center">Initializing...</div>}>
        <BattlePageManager />
      </Suspense>
    </main>
  );
}