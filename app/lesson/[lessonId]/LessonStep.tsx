import { ReactNode } from "react";

const LessonStep = ({ children, title, body }: { children: ReactNode, title?: string, body?: string[] }) => {
    return (
        <div className="w-full sm:px-7 py-5 rounded-xl">
            {title && <h2 className="pb-3 text-3xl">{title}</h2>}
            
            {body && <div className="flex flex-col gap-5">
                {body.map((s, idx) => 
                    <p
                        key={idx}
                        className="text-xl text-start sm:text-center max-w-lg"
                    >
                        {s}
                    </p>
                )}
            </div>}

            {children}
        </div>
    );
}

export default LessonStep;
