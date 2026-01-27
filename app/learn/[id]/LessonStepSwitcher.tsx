'use client';

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

const LessonStepSwitcher = ({ children }: { children: ReactNode }) => {
    return (
        <div>
           <div className={cn(
                '[&>*:nth-child(1)]:p-5',
                '[&>*:nth-child(1)]:bg-red-500',
                '[&_h1]:text-blue-600',
            )}>
            {children}
        </div>
        </div>
    );
}

export default LessonStepSwitcher;
