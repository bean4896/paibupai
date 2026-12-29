import Link from 'next/link'
import Image from 'next/image'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="py-8 md:py-12">
          {/* Top area */}
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between mb-12 md:mb-6">
            <div className="shrink-0 mr-4">
              {/* Logo */}
              <Link className="inline-flex group mb-8 sm:mb-0" href="/" aria-label="Paibupai">
                <Image
                  src="/logo_paibupai.png"
                  alt="Paibupai Logo"
                  width={3553}
                  height={3547}
                  className="h-14 w-auto object-contain transition duration-150 ease-in-out group-hover:opacity-80 md:h-[88px]"
                />
              </Link>
            </div>
          </div>
          {/* Bottom area */}
          <div className="text-center md:flex md:items-center md:justify-between mb-8 md:mb-6">
            <SocialLinks className="mb-4 md:order-2 md:ml-4 md:mb-0" tone="dark" />
          </div>
          <div className="text-xs text-gray-400 text-center md:text-left">
            © 2026 Paibupai Photography. All rights reserved. Professional photography services in Singapore.
            We are committed to delivering exceptional visual content for your business and personal needs.
            For inquiries about our services or to discuss your photography requirements, please{' '}
            <Link className="font-medium text-primary-500 decoration-primary-500 underline-offset-2 hover:underline" href="/#book">
              book us
            </Link>
            .
          </div>
        </div>
      </div>
    </footer>
  )
}
