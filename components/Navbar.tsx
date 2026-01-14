import Image from 'next/image';

const Navbar = () => {
  return (
    <div className='flex justify-center p-4 bg-muted-2'>
      <div className="max-w-5xl w-full flex items-center justify-start gap-5">
        <div className="relative size-12"> {/* fixed size */}
          <Image
            src="/logo.svg"
            alt="Logo"
            fill
            style={{ objectFit: 'contain' }}
          />
        </div>
        <div className="text-xl text-onbg font-bold">MeMather</div>
      </div>
    </div>
  );
}

export default Navbar;
