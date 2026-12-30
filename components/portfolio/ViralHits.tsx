'use client'

import { useState } from 'react'
import { youtubeThumb, type WorkReel } from '@/data/work-reels'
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

function PlayGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

export default function ViralHits() {
  const [open, setOpen] = useState<ViralHit | null>(null)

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

        <p className="mt-8 flex items-center gap-2 text-xs tracking-[0.16em] text-zinc-500 uppercase md:mt-12">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-white">
            <PlayGlyph className="h-3 w-3" />
          </span>
          Tap a brand to watch the film
        </p>

        <ol className="mt-4 border-t border-white/10 md:mt-6">
          {viralHits.map((reel) => (
            <li key={reel.id}>
              <button
                type="button"
                onClick={() => setOpen(reel)}
                className="group flex w-full cursor-pointer items-center gap-3 border-b border-white/10 py-5 text-left transition duration-300 hover:bg-white/[0.03] md:gap-6 md:py-8"
              >
                <span
                  className="relative hidden shrink-0 overflow-hidden rounded-lg bg-black sm:block"
                  style={{ width: 52, aspectRatio: '9 / 16' }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={youtubeThumb(reel.youtubeId, 'hq')}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.src = youtubeThumb(reel.youtubeId, 'mq')
                    }}
                  />
                  <span className="absolute inset-0 grid place-items-center bg-black/25">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-white/95 text-black">
                      <PlayGlyph className="h-3 w-3" />
                    </span>
                  </span>
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2 md:gap-3">
                    <span className="font-cabinet-grotesk block text-[17px] font-extrabold tracking-tight text-white uppercase sm:text-2xl md:text-4xl lg:text-5xl">
                      {reel.name}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-white uppercase md:text-[11px]">
                      <PlayGlyph className="h-2.5 w-2.5" />
                      Watch
                    </span>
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
            </li>
          ))}
        </ol>
      </div>

      <WorkReelModal reel={open ? asWorkReel(open) : null} onClose={() => setOpen(null)} />
    </section>
  )
}
