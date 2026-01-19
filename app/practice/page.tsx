'use client';

import Numpad from "@/components/Numpad";
import { useRouter } from "next/navigation";

const PracticeHomePage = () => {
    const router = useRouter();

    const onExit = () => {
        router.push('/');
    }

  return (
    <section className="flex justify-center lg:px-10 bg-bg">
        <div className="max-w-5xl w-full min-h-dvh flex flex-col items-center justify-between">
            <div className="w-full">
                {/* top bar */}
                <div className="w-full flex gap-4 items-center justify-between px-6 py-3">
                    <button className="text-lg cursor-pointer" onClick={onExit}>
                        ❌
                    </button>
                    <div className="w-full h-4.5 bg-muted-2 rounded-full">
                        <div className="min-w-4.5 w-[80%] h-4.5 rounded-full bg-primary"></div>
                    </div>
                    <div className="font-bold text-xl">1/10</div>
                </div>
            </div>

            {/* numpad */}
            <div className="py-4 sm:px-6 sm:max-w-5xl w-full flex items-center">
                <div className="rounded-4xl sm:py-5 sm:bg-surface w-full flex gap-5 flex-col items-center justify-center">
                    <h1 className="text-center py-3 text-5xl font-bold select-none">14+7</h1>
                    <div className="bg-surface sm:bg-surface-2 h-1 w-full"></div>
                    <div className="px-4 sm: p-0">
                        <Numpad />
                    </div>
                </div>
            </div>

            {/* put numpad in middle on larger screens */}
            <div className="hidden sm:block"></div>
        </div>
    </section>
  )
}

export default PracticeHomePage;
