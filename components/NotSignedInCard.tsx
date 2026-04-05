import { cn } from "@/utils/className";
import { SignedOut } from "@clerk/clerk-react";
import Link from "next/link";

const NotSignedInCard = ({ className, text }: { className?: string, text?: string }) => {
    return (
        <SignedOut>
            <Link href="/login" className={cn(
                "text-xl font-medium pt-4 pb-5 bg-accent-dark text-onaccent! rounded-xl flex justify-center items-center text-center",
                className,
            )}>
                {text || 'Sign in or register to save your progress!'}
            </Link>
        </SignedOut>
    );
};

export default NotSignedInCard;
