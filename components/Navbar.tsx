import Image from 'next/image';
import Link from 'next/link';

const Navbar = () => {
  return (
    <div className="flex justify-center px-4 py-3 sm:py-4 sm:px-10 bg-surface">
      <div className="max-w-5xl w-full flex items-center justify-between gap-5">
        {/* left side */}
        <div className="flex items-center gap-3 sm:gap-6">
          <Link href="/" className="flex items-center gap-3 no-underline mr-2 sm:mr-3">
            <div className="relative size-9 sm:size-11">
              <Image
                src="/logo.svg"
                alt="Logo"
                fill
                style={{ objectFit: "contain" }}
              />
            </div>
            <div className="hidden sm:flex text-xl text-onbg font-bold">MeMather</div>
          </Link>
          <Link href="/" className="hidden sm:block text-lg font-semibold">Home</Link>
          <Link href="/learn" className="text-lg font-semibold">Learn</Link>
          <Link href="/practice" className="text-lg font-semibold">Practice</Link>
          <Link href="/battle" className="text-lg font-semibold">Battle</Link>
        </div>

        {/* right side */}
        <div className="text-3xl">📜</div>
      </div>
    </div>
  );
}

export default Navbar;
