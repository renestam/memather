import { cn } from "@/utils/className";
import { AnimatePresence, motion } from "framer-motion"

interface TransitionContainerProps {
    children: React.ReactNode;
    keyName: any;
    className?: string;
}

const TransitionContainer = ({ children, keyName, className }: TransitionContainerProps) => {
    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={keyName}
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={cn(
                    "sm:max-w-5xl w-full flex items-center",
                    className,
                )}
            >
                {children}
            </motion.div>
        </AnimatePresence>
    );
}

export default TransitionContainer;
