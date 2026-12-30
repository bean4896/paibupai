'use client'

import { useState } from 'react'
import { workReels, youtubeThumb, type WorkReel } from '@/data/work-reels'
import WorkReelModal from './WorkReelModal'

const rows: { items: WorkReel[]; duration: string; reverse?: boolean }[] = [
  { items: workReels.filter((_, index) => index % 3 === 0), duration: '36s' },
  { items: workReels.filter((_, index) => index % 3 === 1), duration: '28s', reverse: true },
  { items: workReels.filter((_, index) => index % 3 === 2), duration: '42s' },
]

function Thumb({ reel }: { reel: WorkReel }) {
  return (
    // Native img: YouTube maxres often returns a 120px stub for Shorts (still HTTP 200).
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={youtubeThumb(reel.youtubeId, 'max')}
      alt=""
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      onError={(event) => {
        event.currentTarget.src = youtubeThumb(reel.youtubeId, 'hq')
      }}
      onLoad={(event) => {
        if (event.currentTarget.naturalWidth < 200) {
          event.currentTarget.src = youtubeThumb(reel.youtubeId, 'hq')
        }
      }}
    />
  )
}

function ReelCard({ reel, onOpen }: { reel: WorkReel; onOpen: (reel: WorkReel) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(reel)}
      className="group relative w-[136px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#121215] text-left sm:w-[150px] md:w-[174px]"
      style={{ aspectRatio: '9 / 16' }}
      aria-label={`Play ${reel.title}, ${reel.client}`}
    >
      <Thumb reel={reel} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-black shadow-lg transition group-hover:scale-110">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </div>
      <div className="absolute right-2 bottom-2 left-2">
        <div className="truncate text-xs font-bold text-white drop-shadow">{reel.views ?? reel.title}</div>
        <div className="truncate text-[9px] tracking-wide text-zinc-400 uppercase">{reel.client}</div>
      </div>
    </button>
  )
}

function ReelRow({
  items,
  duration,
  reverse = false,
  onOpen,
}: {
  items: WorkReel[]
  duration: string
  reverse?: boolean
  onOpen: (reel: WorkReel) => void
}) {
  const track = [...items, ...items, ...items]

  return (
    <div
      className="animate-work-reel flex w-max gap-3 md:gap-4"
      style={{
        animationDuration: duration,
        animationDirection: reverse ? 'reverse' : 'normal',
      }}
    >
      {track.map((reel, index) => (
        <ReelCard key={`${reel.id}-${index}`} reel={reel} onOpen={onOpen} />
      ))}
    </div>
  )
}

export default function PortfolioHero() {
  const [active, setActive] = useState<WorkReel | null>(null)

  return (
    <section className="relative overflow-hidden bg-[#050505] pt-10 pb-14 md:pt-16 md:pb-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: 'radial-gradient(50% 30% at 50% 0%, rgba(255, 87, 34, 0.12), transparent 65%)',
        }}
      />

      <div className="relative mx-auto mb-8 max-w-7xl px-5 sm:px-8 md:mb-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="min-w-0">
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_#FF5722]" />
              <span className="font-mono text-xs tracking-[0.25em] text-zinc-400 uppercase">Our work</span>
            </div>
            <h1
              className="font-cabinet-grotesk max-w-[12ch] font-bold tracking-[-0.045em] text-white uppercase"
              style={{ fontSize: 'clamp(34px, 9vw, 108px)', lineHeight: 0.9 }}
            >
              Start before.
              <br />
              You&apos;re <span className="text-accent">great.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 md:mt-7 md:text-lg">
              F&amp;B, supermarkets, retail, real estate, interior design, automotive, manufacturing, TCM, education,
              professional services and founder branding. Tap any video below to explore our work.
            </p>
          </div>
          <a
            href="#book"
            className="inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 font-cabinet-grotesk text-sm font-bold tracking-[0.16em] text-white uppercase shadow-[0_0_28px_rgba(255,87,34,0.4)] transition hover:bg-[#ff6a3c] md:px-8 md:py-4 md:text-base"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            Book Us
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="relative space-y-3 md:space-y-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#050505] to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#050505] to-transparent md:w-32" />
        {rows.map((row) => (
          <ReelRow
            key={row.duration}
            items={row.items}
            duration={row.duration}
            reverse={row.reverse}
            onOpen={setActive}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[80px] bg-gradient-to-b from-transparent to-[#050505] md:h-[120px]" />

      <WorkReelModal reel={active} onClose={() => setActive(null)} />
    </section>
  )
}
