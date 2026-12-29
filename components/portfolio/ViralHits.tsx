'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { youtubeEmbed, youtubeThumb, type WorkReel } from '@/data/work-reels'
import { viralHits, type ViralHit } from '@/data/viral-hits'
import WorkReelModal from './WorkReelModal'

function asWorkReel(reel: ViralHit): WorkReel {
  return {
    id: reel.id,
    youtubeId: reel.youtubeId,
    client: reel.name,
    title: reel.theme,
    views: `${reel.views} views`,
    disclaimer: reel.disclaimer,
  }
}

function HoverFilm({ reel, origin }: { reel: ViralHit; origin: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden w-[min(42vw,240px)] -translate-x-1/2 -translate-y-1/2 md:block"
    >
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-black shadow-[0_24px_80px_rgba(0,0,0,0.65)] ring-1 ring-white/15">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={youtubeThumb(reel.youtubeId)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          onError={(event) => {
            event.currentTarget.src = youtubeThumb(reel.youtubeId, 'hq')
          }}
        />
        {origin ? (
          <iframe
            src={youtubeEmbed(reel.youtubeId, origin, { mute: true, loop: true })}
            title={reel.name}
            allow="autoplay; encrypted-media"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : null}
      </div>
    </motion.div>
  )
}

export default function ViralHits() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [open, setOpen] = useState<ViralHit | null>(null)
  const [origin, setOrigin] = useState('')

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  return (
    <section className="bg-cream py-16 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_#FF5722]" />
              <p className="font-mono text-xs tracking-[0.25em] text-zinc-400 uppercase">The hits · Biggest numbers</p>
            </div>
            <h2
              className="font-cabinet-grotesk font-extrabold tracking-[-0.045em] text-white uppercase"
              style={{ fontSize: 'clamp(32px, 7vw, 84px)', lineHeight: 0.88 }}
            >
              One video.
              <br />
              <span className="text-accent">2.86M views.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 md:justify-self-end md:text-right">
            Restaurants, supermarkets, retail brands, real estate, automotive and founder brands. Real businesses, real
            stories and real results.
            <span className="mt-3 block">
              One video can make a difference. Consistent content builds a brand.
            </span>
            <span className="mt-3 block text-accent">Explore what we&apos;ve created for businesses across Singapore.</span>
          </p>
        </div>

        <ol className="mt-10 border-t border-white/10 md:mt-16">
          {viralHits.map((reel) => {
            const isActive = activeId === reel.id
            const dimmed = activeId !== null && !isActive
            return (
              <li
                key={reel.id}
                className="relative"
                onMouseEnter={() => setActiveId(reel.id)}
                onMouseLeave={() => setActiveId(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpen(reel)}
                  className={`flex w-full items-center gap-3 border-b border-white/10 py-5 text-left transition duration-300 md:gap-8 md:py-9 ${
                    dimmed ? 'opacity-25' : 'opacity-100'
                  }`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="font-cabinet-grotesk block text-[17px] font-extrabold tracking-tight text-white uppercase sm:text-2xl md:text-4xl lg:text-5xl">
                      {reel.name}
                    </span>
                    <span className="mt-1 block text-xs text-zinc-500 md:text-sm">{reel.theme}</span>
                    {reel.disclaimer ? (
                      <span className="mt-2 block max-w-xl text-[10px] leading-relaxed text-zinc-600 md:text-[11px]">
                        {reel.disclaimer}
                      </span>
                    ) : null}
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="font-cabinet-grotesk block text-[17px] font-extrabold tracking-tight text-accent uppercase sm:text-2xl md:text-4xl lg:text-5xl">
                      {reel.views}
                    </span>
                    <span className="mt-0.5 block text-[10px] tracking-[0.16em] text-zinc-500 uppercase">views</span>
                  </span>
                </button>

                <AnimatePresence>{isActive ? <HoverFilm reel={reel} origin={origin} /> : null}</AnimatePresence>
              </li>
            )
          })}
        </ol>
      </div>

      <WorkReelModal reel={open ? asWorkReel(open) : null} onClose={() => setOpen(null)} />
    </section>
  )
}
