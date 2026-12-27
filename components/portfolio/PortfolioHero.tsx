'use client'

import { useState } from 'react'
import { workReels, youtubeThumb, type WorkReel } from '@/data/work-reels'
import WorkReelModal from './WorkReelModal'

const rows: { items: WorkReel[]; duration: string; reverse?: boolean }[] = [
  { items: workReels.filter((_, index) => index % 3 === 0), duration: '80s' },
  { items: workReels.filter((_, index) => index % 3 === 1), duration: '64s', reverse: true },
  { items: workReels.filter((_, index) => index % 3 === 2), duration: '92s' },
]

const stats = [
  { value: '60,000', label: 'Videos produced' },
  { value: '400+', label: 'Local brand partners' },
  { value: '100+', label: 'Personal brands' },
]

function Thumb({ reel }: { reel: WorkReel }) {
  return (
    // Native img: YouTube maxres can 404; Next optimizer would cache the miss.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={youtubeThumb(reel.youtubeId)}
      alt=""
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      onError={(event) => {
        event.currentTarget.src = youtubeThumb(reel.youtubeId, 'hq')
      }}
    />
  )
}

function ReelCard({ reel, onOpen }: { reel: WorkReel; onOpen: (reel: WorkReel) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(reel)}
      className="group relative w-[120px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#121215] text-left sm:w-[150px] md:w-[174px]"
      style={{ aspectRatio: '9 / 16' }}
      aria-label={`Play ${reel.title}, ${reel.client}`}
    >
      <Thumb reel={reel} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      <div className="absolute inset-0 grid place-items-center opacity-0 transition group-hover:opacity-100">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-white/95 text-black">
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
    <section className="relative overflow-hidden bg-[#050505] pt-12 pb-16 md:pt-16 md:pb-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: 'radial-gradient(50% 30% at 50% 0%, rgba(255, 87, 34, 0.12), transparent 65%)',
        }}
      />

      <div className="relative mx-auto mb-9 max-w-7xl px-5 sm:px-8 md:mb-12">
        <div className="mb-4 flex items-center gap-3">
          <span className="inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_#FF5722]" />
          <span className="font-mono text-xs tracking-[0.25em] text-zinc-400 uppercase">
            Our work · Selected cut
          </span>
        </div>
        <h1
          className="font-cabinet-grotesk font-bold tracking-[-0.045em] text-white uppercase"
          style={{ fontSize: 'clamp(38px, 6.6vw, 116px)', lineHeight: 0.86 }}
        >
          <span className="sm:whitespace-nowrap">Short-form video.</span>
          <br />
          For{' '}
          <span
            className="inline-block rounded-[0.1em] bg-accent px-[0.1em] pb-[0.03em] text-white"
            style={{ boxShadow: 'rgba(255, 87, 34, 0.5) 0px 0px 60px' }}
          >
            business
          </span>
          .
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">
          Paibupai is a Singapore all-women advertising team. One-stop short-form video marketing: social accounts,
          content planning, filming, editing, publishing and operations.
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">
          F&B, supermarket and retail, residential and industrial property, interior design, food, automotive,
          manufacturing, services, TCM and education. We also build founder IP for entrepreneurs and professionals.
        </p>
        <div className="mt-10 grid max-w-3xl grid-cols-3 gap-4 md:gap-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-cabinet-grotesk text-2xl font-extrabold tracking-tight text-white md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[10px] tracking-[0.14em] text-zinc-400 uppercase md:text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative space-y-3 md:space-y-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#050505] to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#050505] to-transparent md:w-32" />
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

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-b from-transparent to-[#050505]" />

      <WorkReelModal reel={active} onClose={() => setActive(null)} />
    </section>
  )
}
