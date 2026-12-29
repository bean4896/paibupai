'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Dialog, DialogPanel } from '@headlessui/react'
import { reviewChats, reviewStats, type ReviewShot } from '@/data/reviews'

function ShotButton({
  shot,
  sizes,
  onOpen,
}: {
  shot: ReviewShot
  sizes: string
  onOpen: (shot: ReviewShot) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(shot)}
      className="block w-full overflow-hidden rounded-2xl bg-warm text-left ring-1 ring-white/8 transition hover:ring-accent/50"
    >
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        className="h-auto w-full"
      />
    </button>
  )
}

export default function ClientReviews() {
  const [open, setOpen] = useState<ReviewShot | null>(null)

  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="grid items-end gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)] md:gap-12">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_#FF5722]" />
              <p className="font-mono text-xs tracking-[0.25em] text-zinc-400 uppercase">
                Client notes · From the chats
              </p>
            </div>
            <h2
              className="font-cabinet-grotesk font-extrabold tracking-[-0.045em] text-white uppercase"
              style={{ fontSize: 'clamp(32px, 7vw, 84px)', lineHeight: 0.9 }}
            >
              Don&apos;t take
              <br />
              <span className="text-accent">our word.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400 md:justify-self-end md:pb-2 md:text-right md:text-[15px]">
            Directly from our clients&apos; social media dashboards. Real brands, real accounts, real numbers. Organic
            reach, zero ad spend.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-3 sm:gap-4 md:mt-16 md:gap-5">
          {reviewStats.map((shot) => (
            <ShotButton
              key={shot.src}
              shot={shot}
              sizes="(min-width: 1440px) 420px, 33vw"
              onOpen={setOpen}
            />
          ))}
        </div>

        <div className="mt-4 columns-2 gap-3 sm:mt-5 sm:gap-4 md:columns-3 lg:columns-4 xl:columns-5">
          {reviewChats.map((shot) => (
            <div key={shot.src} className="mb-3 break-inside-avoid sm:mb-4">
              <ShotButton
                shot={shot}
                sizes="(min-width: 1280px) 260px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                onOpen={setOpen}
              />
            </div>
          ))}
        </div>
      </div>

      <Dialog open={Boolean(open)} onClose={() => setOpen(null)} className="relative z-50">
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" aria-hidden="true" />
        <div className="fixed inset-0 overflow-y-auto p-4 md:p-8">
          <DialogPanel className="relative mx-auto flex min-h-full items-center justify-center">
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="absolute top-0 right-0 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-xl text-white transition hover:bg-white/20"
              aria-label="Close"
            >
              ×
            </button>
            {open ? (
              <Image
                src={open.src}
                alt={open.alt}
                width={open.width}
                height={open.height}
                sizes="min(920px, 92vw)"
                className="max-h-[88vh] w-auto max-w-full rounded-2xl object-contain"
              />
            ) : null}
          </DialogPanel>
        </div>
      </Dialog>
    </section>
  )
}
