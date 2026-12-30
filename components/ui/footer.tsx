import Link from 'next/link'
import Image from 'next/image'
import SocialLinks from './SocialLinks'
import NewsletterForm from './NewsletterForm'

const WHATSAPP_PRIMARY = 'https://wa.me/6586862765'
const WHATSAPP_SECONDARY = 'https://wa.me/6586862718'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-cream">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-12 pb-24 md:pt-16 md:pb-28">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <div>
              <Link className="inline-flex group" href="/" aria-label="Paibupai">
                <Image
                  src="/logo_paibupai.png"
                  alt="Paibupai Logo"
                  width={3553}
                  height={3547}
                  className="h-14 w-auto object-contain transition duration-150 ease-in-out group-hover:opacity-80 md:h-16"
                />
              </Link>
              <p className="font-cabinet-grotesk mt-4 text-lg font-extrabold tracking-tight text-white uppercase">
                Paibupai | 拍不拍
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-400">
                Make Videos. Build Brands. Grow Business.
              </p>
            </div>

            <div>
              <h2 className="font-cabinet-grotesk text-sm font-bold tracking-[0.16em] text-white uppercase">
                Stay Connected
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Subscribe to our newsletter for the latest social media trends, marketing insights, video production
                packages and exclusive offers.
              </p>
              <NewsletterForm />
            </div>

            <div>
              <h2 className="font-cabinet-grotesk text-sm font-bold tracking-[0.16em] text-white uppercase">
                Our Studio &amp; Factory
              </h2>
              <p className="mt-3 text-[11px] tracking-[0.16em] text-zinc-500 uppercase">Showroom</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-300">47 Sunrise Drive, Singapore 806550</p>
              <p className="mt-4 text-[11px] tracking-[0.16em] text-zinc-500 uppercase">Factory</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                9010 Tampines Street 93, #02-89, Singapore 528844
              </p>
            </div>

            <div>
              <h2 className="font-cabinet-grotesk text-sm font-bold tracking-[0.16em] text-white uppercase">
                Contact Us
              </h2>
              <p className="mt-3 text-sm font-semibold text-white">MR ADVERTISING PTE. LTD.</p>
              <p className="mt-3 text-sm text-zinc-400">
                WhatsApp:{' '}
                <a className="text-white transition hover:text-accent" href={WHATSAPP_PRIMARY} target="_blank" rel="noopener noreferrer">
                  +65 8686 2765
                </a>
                {' / '}
                <a className="text-white transition hover:text-accent" href={WHATSAPP_SECONDARY} target="_blank" rel="noopener noreferrer">
                  +65 8686 2718
                </a>
              </p>
              <p className="mt-2 text-sm text-zinc-400">
                Email:{' '}
                <a className="text-white transition hover:text-accent" href="mailto:paibupai.sg@gmail.com">
                  paibupai.sg@gmail.com
                </a>
              </p>
              <Link
                href="/#book"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-white"
              >
                Book Us
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8">
            <p className="font-cabinet-grotesk mb-4 text-center text-sm font-bold tracking-[0.18em] text-white uppercase md:text-left">
              Follow Us｜关注我们
            </p>
            <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
              <SocialLinks tone="dark" />
              <p className="text-xs text-zinc-500">© 2026 PAIBUPAI. All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
