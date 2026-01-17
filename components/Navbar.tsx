import Image from 'next/image';
import Link from 'next/link';

const Navbar = () => {
  return (
    <div className="flex justify-center p-4 sm:px-10 bg-muted-2">
      <div className="max-w-5xl w-full flex items-center justify-between gap-5">
        {/* left side */}
        <Link href="/" className="flex items-center gap-3 no-underline">
          <div className="relative size-12"> {/* fixed size */}
            <Image
              src="/logo.svg"
              alt="Logo"
              fill
              style={{ objectFit: "contain" }}
            />
          </div>
          <div className="text-xl text-onbg font-bold">MeMather</div>
        </Link>

        {/* right side */}
        <div className="text-3xl">📜</div>
      </div>
    </div>
  );
}

export default Navbar;
