'use client';

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import ThemeToggle from './ThemeToggle'

const Navbar = () => {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }


  const linkClass = (href: string) =>
    `text-lg font-semibold transition-colors hover:text-primary ${
      isActive(href)
        ? 'text-primary underline underline-offset-8'
        : 'text-secondary'
    }`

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
                style={{ objectFit: 'contain' }}
              />
            </div>
            <div className="hidden sm:flex text-xl text-onbg font-bold">
              MeMather
            </div>
          </Link>

          <Link href="/" className={`hidden sm:block ${linkClass('/')}`}>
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

        {/* right side */}
        <ThemeToggle />
      </div>
    </div>
  )
}

export default Navbar
