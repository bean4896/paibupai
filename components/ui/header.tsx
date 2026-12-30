'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

function bookHref(pathname: string) {
  if (pathname === '/' || pathname.startsWith('/services')) return '#book'
  return '/#book'
}

const desktopNavLinkClass =
  'font-cabinet-grotesk text-[12px] font-bold tracking-[0.16em] text-white uppercase transition hover:text-[#FF5722] md:text-[13px]'

const mobileNavLinkClass =
  'font-cabinet-grotesk text-[15px] font-bold tracking-[0.18em] text-white uppercase transition hover:text-[#FF5722]'

const bookClass =
  'group inline-flex items-center gap-2.5 rounded-full bg-[#FF5722] px-4 py-2.5 font-cabinet-grotesk text-[12px] font-bold tracking-[0.16em] text-white uppercase shadow-[0_0_24px_rgba(255,87,34,0.35)] transition duration-200 hover:bg-[#ff6a3c] sm:px-5 md:text-[13px]'

export default function Header() {
  const pathname = usePathname()
  const isHomePage = pathname === '/'
  const isServicesPage = pathname.startsWith('/services')
  const isAboutPage = pathname.startsWith('/about')
  const isWorkPage = isHomePage || pathname.startsWith('/portfolio')
  const isBlogPage = pathname.startsWith('/blog')
  const stickyHeader = isHomePage || isServicesPage || isAboutPage || isWorkPage || isBlogPage
  const menuRef = useRef<HTMLDetailsElement>(null)

  const closeMenu = () => {
    menuRef.current?.removeAttribute('open')
    document.body.style.overflow = ''
  }

  useEffect(() => {
    closeMenu()
  }, [pathname])

  useEffect(() => {
    const menu = menuRef.current
    if (!menu) return

    const onToggle = () => {
      document.body.style.overflow = menu.open ? 'hidden' : ''
    }

    menu.addEventListener('toggle', onToggle)
    return () => {
      menu.removeEventListener('toggle', onToggle)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <header
      className={
        stickyHeader
          ? 'sticky top-0 z-30 w-full border-b border-white/10 bg-[#050505]/90 backdrop-blur-md'
          : 'absolute top-0 z-30 w-full has-[[open]]:border-b has-[[open]]:border-white/10 has-[[open]]:bg-[#050505]'
      }
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-24 items-center justify-between md:h-28 md:py-4">
          <div className="mr-4 shrink-0">
            <Link
              className="group relative block size-[72px] overflow-hidden sm:size-20 md:size-20"
              href="/"
              aria-label="Paibupai"
              onClick={closeMenu}
            >
              <Image
                src="/logo_paibupai.png"
                alt="Paibupai Logo"
                width={3553}
                height={3547}
                className="h-full w-full scale-[1.38] object-contain transition duration-150 ease-in-out group-hover:opacity-80"
                priority
              />
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
          <nav className="hidden items-center gap-4 sm:gap-6 md:flex md:gap-8">
            <Link
              href="/"
              className={`${desktopNavLinkClass} ${isWorkPage ? 'text-[#FF5722]' : ''}`}
            >
              Our Work
            </Link>
            <Link
              href="/services"
              className={`${desktopNavLinkClass} ${isServicesPage ? 'text-[#FF5722]' : ''}`}
            >
              Our Service
            </Link>
            <Link
              href="/about"
              className={`${desktopNavLinkClass} ${isAboutPage ? 'text-[#FF5722]' : ''}`}
            >
              About
            </Link>
            <Link
              href="/blog"
              className={`${desktopNavLinkClass} ${isBlogPage ? 'text-[#FF5722]' : ''}`}
            >
              Blog
            </Link>
            <a href={bookHref(pathname)} className={bookClass}>
              <span className="h-1.5 w-1.5 rounded-full bg-white transition-transform duration-200 group-hover:scale-125" />
              Book Us
              <span aria-hidden="true" className="text-white transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </a>
          </nav>

          <a
            href={bookHref(pathname)}
            className={`${bookClass} px-3 py-2 text-[11px] md:hidden`}
            onClick={closeMenu}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            Book Us
            <span aria-hidden="true" className="text-white">
              →
            </span>
          </a>

          <details ref={menuRef} className="group relative z-40 shrink-0 md:hidden">
            <summary
              className="relative flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full [&::-webkit-details-marker]:hidden"
              aria-label="Menu"
            >
              <span className="absolute h-[1.5px] w-5 bg-white transition duration-200 -translate-y-1.5 group-open:translate-y-0 group-open:rotate-45" />
              <span className="absolute h-[1.5px] w-5 bg-white transition duration-200 group-open:opacity-0" />
              <span className="absolute h-[1.5px] w-5 bg-white transition duration-200 translate-y-1.5 group-open:translate-y-0 group-open:-rotate-45" />
            </summary>

            <div className="fixed top-24 right-0 bottom-0 left-0 z-20 bg-black/50" onClick={closeMenu} />
            <nav className="fixed top-24 right-0 left-0 z-30 border-b border-white/10 bg-[#050505]">
              <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8">
                <Link
                  href="/"
                  className={`${mobileNavLinkClass} ${isWorkPage ? 'text-[#FF5722]' : ''}`}
                  onClick={closeMenu}
                >
                  Our Work
                </Link>
                <Link
                  href="/services"
                  className={`${mobileNavLinkClass} ${isServicesPage ? 'text-[#FF5722]' : ''}`}
                  onClick={closeMenu}
                >
                  Our Service
                </Link>
                <Link
                  href="/about"
                  className={`${mobileNavLinkClass} ${isAboutPage ? 'text-[#FF5722]' : ''}`}
                  onClick={closeMenu}
                >
                  About
                </Link>
                <Link
                  href="/blog"
                  className={`${mobileNavLinkClass} ${isBlogPage ? 'text-[#FF5722]' : ''}`}
                  onClick={closeMenu}
                >
                  Blog
                </Link>
                <a
                  href={bookHref(pathname)}
                  className="inline-flex w-fit items-center gap-2.5 rounded-full bg-[#FF5722] px-5 py-3 font-cabinet-grotesk text-[13px] font-bold tracking-[0.16em] text-white uppercase"
                  onClick={closeMenu}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  Book Us
                  <span aria-hidden="true" className="text-white">
                    →
                  </span>
                </a>
              </div>
            </nav>
          </details>
          </div>
        </div>
      </div>
    </header>
  )
}
