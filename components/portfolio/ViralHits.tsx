'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { youtubeEmbed, youtubeThumb } from '@/data/work-reels'
import { viralHits, type ViralHit } from '@/data/viral-hits'

function HoverFilm({ reel, origin }: { reel: ViralHit; origin: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute top-1/2 left-1/2 z-20 w-[min(42vw,240px)] -translate-x-1/2 -translate-y-1/2"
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
  const [origin, setOrigin] = useState('')

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_#FF5722]" />
              <p className="font-mono text-xs tracking-[0.25em] text-zinc-400 uppercase">The cuts · The hits</p>
            </div>
            <h2
              className="font-cabinet-grotesk font-extrabold tracking-[-0.045em] text-white uppercase"
              style={{ fontSize: 'clamp(36px, 6vw, 84px)', lineHeight: 0.88 }}
            >
              The films that
              <br />
              <span className="text-accent">broke out.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 md:justify-self-end md:text-right">
            Shorts people actually watch — F&amp;B, retail, founder IP, and brands that travel.
            <span className="mt-3 block text-accent">Hover a name. The film plays.</span>
          </p>
        </div>

        <ol className="mt-14 border-t border-white/10 md:mt-20">
          {viralHits.map((reel, index) => {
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
                  onClick={() => {
                    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
                    setActiveId(isActive ? null : reel.id)
                  }}
                  onFocus={() => setActiveId(reel.id)}
                  onBlur={() => setActiveId(null)}
                  className={`flex w-full items-center gap-4 border-b border-white/10 py-7 text-left transition duration-300 md:gap-8 md:py-9 ${
                    dimmed ? 'opacity-25' : 'opacity-100'
                  }`}
                >
                  <span className="w-8 shrink-0 font-mono text-[11px] tracking-wide text-zinc-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="font-cabinet-grotesk block text-xl font-extrabold tracking-tight text-white uppercase md:text-4xl lg:text-5xl">
                      {reel.name}
                    </span>
                    <span className="mt-1 block text-xs text-zinc-500 md:text-sm">{reel.theme}</span>
                    {reel.disclaimer ? (
                      <span className="mt-2 block max-w-xl text-[10px] leading-relaxed text-zinc-600 md:text-[11px]">
                        {reel.disclaimer}
                      </span>
                    ) : null}
                  </span>
                  {reel.views ? (
                    <span className="hidden shrink-0 text-right sm:block">
                      <span className="font-cabinet-grotesk text-lg font-bold tracking-tight text-white uppercase md:text-2xl">
                        {reel.views}
                      </span>
                    </span>
                  ) : null}
                </button>

                <AnimatePresence>{isActive ? <HoverFilm reel={reel} origin={origin} /> : null}</AnimatePresence>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
