'use client';

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import ThemeToggle from './ThemeToggle'
import { useState } from 'react';

import {
  SignInButton,
  SignOutButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs'
import { cn } from '@/utils/className';

const Navbar = () => {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  const linkClass = (href: string) =>
    `text-lg text-start font-semibold rounded-full px-3 md:px-2.5 transition-colors border-2 hover:bg-primary hover:border-primary hover:text-onprimary ${
      isActive(href)
        ? 'text-onmuted bg-muted border-primary'
        : 'text-onsurface-2 border-muted-3 bg-surface'
    }`

  return (
    <div className="sticky top-0 z-50 flex justify-center px-4 py-4 sm:py-4 sm:px-10 drop-shadow-xl">
      <div className="md:h-12 flex max-w-5xl w-full justify-between items-center gap-3">

        {/* LEFT SIDE */}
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

        {/* HAMBURGER */}
        <button
          className="flex md:hidden items-center px-2 py-2 border-2 border-muted-3 rounded-full bg-surface"
          aria-label="Open menu"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* MIDDLE */}
        <div className={cn(
          "md:absolute md:top-4 md:left-[50%] md:-translate-x-[50%] overflow-x-visible flex items-center justify-between",
          "gap-5 bg-surface sm:bg-transparent md:bg-surface border-2 border-muted-3 sm:border-none",
          "p-2 sm:p-0 md:p-2 rounded-3xl md:rounded-full",
          "hidden md:flex"
        )}>
          <div className="flex items-center gap-1 md:gap-2 flex-wrap">
            <Link href="/" className={linkClass('/')}>Home</Link>
            <Link href="/learn" className={linkClass('/learn')}>Learn</Link>
            <Link href="/practice" className={linkClass('/practice')}>Practice</Link>
            <Link href="/battle" className={linkClass('/battle')}>Battle</Link>
            <SignedOut>
              <div className="min-[367px]:block min-[462px]:hidden  mw-0.5 mx-2 h-7 bg-red-500" />
              <Link href="/login" className={linkClass('/login')}>Login</Link>
            </SignedOut>
            <SignedOut>
              <Link href="/register" className={linkClass('/register')}>Register</Link>
            </SignedOut>
          </div>
        </div>

        {/* MOBILE DROPDOWN */}
        {mobileMenuOpen && (
          <div className="absolute top-18 left-3 right-3 z-50 md:hidden bg-surface border-2 border-muted-3 rounded-3xl shadow-lg p-4 animate-fade-in">
            <div className="flex flex-wrap gap-2 justify-start">
              <Link href="/" className={linkClass('/')} onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link href="/learn" className={linkClass('/learn')} onClick={() => setMobileMenuOpen(false)}>Learn</Link>
              <Link href="/practice" className={linkClass('/practice')} onClick={() => setMobileMenuOpen(false)}>Practice</Link>
              <Link href="/battle" className={linkClass('/battle')} onClick={() => setMobileMenuOpen(false)}>Battle</Link>
              <div className="md:hidden">
                <SignedOut>
                  <Link href="/login" className={linkClass('/login')} onClick={() => setMobileMenuOpen(false)}>Login</Link>
                </SignedOut>
              </div>
              <div className="md:hidden">
                <SignedOut>
                  <Link href="/register" className={linkClass('/register')} onClick={() => setMobileMenuOpen(false)}>Register</Link>
                </SignedOut>
              </div>
            </div>
          </div>
        )}

        {/* RIGHT SIDE */}
        <div className="flex gap-1 md:gap-2 items-center">
          <SignedOut>
            <Link href="/login" className={linkClass('/login')} onClick={() => setMobileMenuOpen(false)}>Login</Link>
          </SignedOut>
          <SignedOut>
            <Link href="/register" className={linkClass('/register')} onClick={() => setMobileMenuOpen(false)}>Register</Link>
          </SignedOut>
          <ThemeToggle />
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  userButtonAvatarBox: {
                    width: 48,
                    height: 48,
                  },
                },
              }}
            />
          </SignedIn>
        </div>

      </div>
    </div>
  );
};

export default Navbar;
