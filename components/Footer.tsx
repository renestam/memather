import { SignedIn, UserButton } from "@clerk/nextjs";
import ThemeToggle from "./ThemeToggle";

const Footer = () => {
  return (
    <footer className="flex justify-center px-4 pt-3 pb-7 sm:py-4 sm:px-14">
      <div className="max-w-5xl w-full text-muted-2 text-center font-semibold flex items-center justify-start xl:justify-center gap-5">
        © 2025 MeMather. All rights reserved.
      </div>
      <div className="md:hidden">
        <div className="gap-4 hidden sm:flex">
          <div className="pb-[0.1rem] hidden sm:block"><ThemeToggle /></div>
          <div className="flex">
            <SignedIn>
              <UserButton
                appearance={{
                  elements: {
                    userButtonAvatarBox: {
                      width: 35,
                      height: 35,
                    },
                  },
                }}
              />
            </SignedIn>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer;
