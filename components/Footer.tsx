import ThemeToggle from "./ThemeToggle";

const Footer = () => {
  return (
    <footer className="flex justify-center px-4 pt-3 pb-7 sm:py-4 sm:px-14">
      <div className="max-w-5xl w-full text-muted-2 text-center font-semibold flex items-center justify-start xl:justify-center gap-5">
        © 2025 MeMather. All rights reserved.
      </div>
      <div className="md:hidden">
        <ThemeToggle />
      </div>
    </footer>
  )
}

export default Footer;
