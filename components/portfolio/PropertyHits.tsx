'use client'

import { useEffect, useState } from 'react'
import { youtubeEmbed, youtubeThumb, type WorkReel } from '@/data/work-reels'
import { propertyReels, type PropertyReel } from '@/data/property-reels'
import WorkReelModal from './WorkReelModal'

function asWorkReel(reel: PropertyReel): WorkReel {
  return {
    id: reel.id,
    youtubeId: reel.youtubeId,
    client: reel.name,
    title: reel.theme,
  }
}

function PropertyCard({
  reel,
  origin,
  active,
  onHover,
  onOpen,
}: {
  reel: PropertyReel
  origin: string
  active: boolean
  onHover: (id: string | null) => void
  onOpen: (reel: PropertyReel) => void
}) {
  return (
    <button
      type="button"
      onMouseEnter={() => {
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) onHover(reel.id)
      }}
      onMouseLeave={() => onHover(null)}
      onClick={() => onOpen(reel)}
      className="group w-full text-left"
      aria-label={`Play ${reel.theme}, ${reel.name}`}
    >
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.75rem] bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={youtubeThumb(reel.youtubeId)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          onError={(event) => {
            event.currentTarget.src = youtubeThumb(reel.youtubeId, 'hq')
          }}
        />
        {active && origin ? (
          <iframe
            src={youtubeEmbed(reel.youtubeId, origin, { mute: true, loop: true })}
            title={reel.name}
            allow="autoplay; encrypted-media"
            className="pointer-events-none absolute inset-0 h-full w-full border-0"
          />
        ) : null}
      </div>
    </button>
  )
}

export default function PropertyHits() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [open, setOpen] = useState<PropertyReel | null>(null)
  const [origin, setOrigin] = useState('')

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)] md:gap-12">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_#FF5722]" />
              <p className="font-mono text-xs tracking-[0.25em] text-zinc-400 uppercase">
                Real estate · Most of what we shoot
              </p>
            </div>
            <h2
              className="font-cabinet-grotesk max-w-[12ch] font-extrabold tracking-[-0.045em] text-white uppercase"
              style={{ fontSize: 'clamp(32px, 7vw, 84px)', lineHeight: 0.9 }}
            >
              We shoot
              <br />
              <span className="text-accent">Singapore real estate.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400 md:justify-self-end md:pb-2 md:text-right md:text-[15px]">
            Real estate agents, agencies and developers. We know the struggle — dedicated video teams and group packages
            to help you start and grow.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:mt-16 md:grid-cols-4">
          {propertyReels.map((reel) => (
            <PropertyCard
              key={reel.id}
              reel={reel}
              origin={origin}
              active={activeId === reel.id}
              onHover={setActiveId}
              onOpen={setOpen}
            />
          ))}
        </div>
      </div>

      <WorkReelModal reel={open ? asWorkReel(open) : null} onClose={() => setOpen(null)} />
    </section>
  )
}
