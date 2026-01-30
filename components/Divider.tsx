import { cn } from "@/lib/utils";

const Divider = ({ className }: { className?: string }) => {
    return (
        <div className={cn(
            "bg-surface sm:bg-surface-2 h-1 w-full my-4",
            className,
        )} />
    );
};

export default Divider;
