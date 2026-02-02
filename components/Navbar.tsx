'use client';

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import ThemeToggle from './ThemeToggle'

import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs'

const Navbar = () => {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }


  const linkClass = (href: string) =>
    `text-lg font-semibold rounded-full px-2.5 transition-colors border-2 hover:bg-primary hover:border-primary hover:text-onprimary ${
      isActive(href)
        ? 'text-onmuted bg-muted border-primary'
        : 'text-onsurface-2 border-muted-3 bg-surface'
    }`

  return (
    <div className="sticky top-0 z-50 flex justify-center px-4 py-4 sm:py-4 sm:px-10 drop-shadow-xl">
      <div className="h-12 flex max-w-5xl w-full justify-center sm:justify-between items-center">
        {/* left side */}
        <Link href="/" className="hidden md:flex items-center gap-3 no-underline mr-2 sm:mr-3">
          <div className="relative size-9 sm:size-11">
            <Image
              src="/logo.svg"
              alt="Logo"
              fill
              style={{ objectFit: 'contain' }}
            />
          </div>
          <div className="hidden sm:flex text-xl text-onbg font-bold">
            MeMather
          </div>
        </Link>
        
        {/* middle side */}
        <div className="md:absolute md:top-4 md:left-[50%] md:-translate-x-[50%] overflow-x-visible flex items-center justify-between gap-5 bg-surface sm:bg-transparent md:bg-surface border-2 border-muted-3 sm:border-none p-2 sm:p-0 md:p-2 rounded-full">
          <div className="flex items-center gap-1 md:gap-2">
            <Link href="/" className={linkClass('/')}>
              Home
            </Link>
            <Link href="/learn" className={linkClass('/learn')}>
              Learn
            </Link>
            <Link href="/practice" className={linkClass('/practice')}>
              Practice
            </Link>
            <Link href="/battle" className={linkClass('/battle')}>
              Battle
            </Link>
          </div>
        </div>

        {/* right side */}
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
    </div>
  );
};

export default Navbar;
