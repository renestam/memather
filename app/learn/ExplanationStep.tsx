import { ReactNode } from "react";

const ExplanationStep = ({ children }: { children: ReactNode }) => {
    return (
        <div className="bg-muted px-7 py-5 rounded-xl">
            {children}
        </div>
    );
}

export default ExplanationStep;
