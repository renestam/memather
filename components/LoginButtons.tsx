import { SignedOut, SignUpButton, SignInButton, SignedIn, UserButton } from "@clerk/nextjs";

const LoginButtons = () => {
    return <div className="flex gap-2">
        <SignedOut>
            <SignUpButton>
                <button className="bg-primary text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                    Sign Up
                </button>
            </SignUpButton>
            <SignInButton>
                <button className="bg-primary text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                    Sign In
                </button>
            </SignInButton>
        </SignedOut>
        <SignedIn>
            <UserButton />
        </SignedIn>
    </div>;
}

export default LoginButtons;
