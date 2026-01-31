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
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="py-4 sm:px-6 sm:max-w-5xl w-full flex items-center"
            >
                <div className={className}>
                    {children}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}

export default TransitionContainer;
