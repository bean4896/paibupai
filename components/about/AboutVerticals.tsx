'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { youtubeEmbed, youtubeThumb, type WorkReel } from '@/data/work-reels'
import { aboutVerticals, type AboutShot } from '@/data/about'
import WorkReelModal from '@/components/portfolio/WorkReelModal'
import Reveal from '@/components/sections/Reveal'

function asWorkReel(shot: AboutShot): WorkReel {
  return {
    id: shot.id,
    youtubeId: shot.youtubeId,
    client: shot.client ?? '',
    title: shot.title || shot.client || 'Film',
    views: shot.views,
    platform: shot.platform,
    disclaimer: shot.disclaimer,
  }
}

function FilmCard({
  shot,
  origin,
  active,
  onHover,
  onOpen,
}: {
  shot: AboutShot
  origin: string
  active: boolean
  onHover: (id: string | null) => void
  onOpen: (shot: AboutShot) => void
}) {
  const label = [shot.title, shot.client].filter(Boolean).join(', ')

  return (
    <button
      type="button"
      onMouseEnter={() => onHover(shot.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(shot.id)}
      onBlur={() => onHover(null)}
      onClick={() => onOpen(shot)}
      className="group w-full text-left"
      aria-label={label ? `Play ${label}` : 'Play film'}
    >
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.75rem] bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={youtubeThumb(shot.youtubeId)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          onError={(event) => {
            event.currentTarget.src = youtubeThumb(shot.youtubeId, 'hq')
          }}
        />
        {active && origin ? (
          <iframe
            src={youtubeEmbed(shot.youtubeId, origin, { mute: true, loop: true })}
            title={label}
            allow="autoplay; encrypted-media"
            className="pointer-events-none absolute inset-0 h-full w-full border-0"
          />
        ) : null}
        {shot.client || shot.title ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent px-3 pt-10 pb-3">
            {shot.client ? (
              <p className="truncate text-[10px] tracking-[0.16em] text-accent uppercase">{shot.client}</p>
            ) : null}
            {shot.title ? (
              <p className="mt-0.5 truncate text-xs font-semibold text-white">{shot.title}</p>
            ) : null}
            {shot.views ? (
              <p className="mt-0.5 truncate text-[11px] text-zinc-400">
                {shot.views}
                {shot.platform ? ` · ${shot.platform}` : ''}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </button>
  )
}

export default function AboutVerticals() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [open, setOpen] = useState<AboutShot | null>(null)
  const [origin, setOrigin] = useState('')

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  return (
    <>
      <section className="bg-cream pb-8 md:pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-5 flex items-center gap-3">
              <span className="inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_#FF5722]" />
              <p className="font-mono text-xs tracking-[0.25em] text-zinc-400 uppercase">The work · By industry</p>
            </div>
            <h2
              className="font-cabinet-grotesk max-w-[12ch] font-extrabold tracking-[-0.045em] text-white uppercase"
              style={{ fontSize: 'clamp(36px, 6vw, 84px)', lineHeight: 0.88 }}
            >
              Your competitors
              <br />
              <span className="text-accent">are already filming.</span>
            </h2>
          </Reveal>
        </div>
      </section>

      {aboutVerticals.map((vertical) => (
        <section key={vertical.id} className="scroll-mt-28 bg-cream py-12 md:py-16" id={vertical.id}>
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid items-end gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)] md:gap-12">
              <div>
                <p className="font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase">{vertical.eyebrow}</p>
                <h3
                  className="font-cabinet-grotesk mt-3 max-w-[16ch] font-extrabold tracking-[-0.04em] text-white uppercase"
                  style={{ fontSize: 'clamp(28px, 4.5vw, 52px)', lineHeight: 0.9 }}
                >
                  {vertical.title}
                  <br />
                  <span className="text-accent">{vertical.accent}</span>
                </h3>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-zinc-400 md:justify-self-end md:text-right md:text-[15px]">
                {vertical.copy}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:mt-10 md:grid-cols-4">
              {vertical.films.map((shot) => (
                <FilmCard
                  key={shot.id}
                  shot={shot}
                  origin={origin}
                  active={activeId === shot.id}
                  onHover={setActiveId}
                  onOpen={setOpen}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2
              className="font-cabinet-grotesk max-w-[16ch] font-extrabold tracking-[-0.045em] text-white uppercase"
              style={{ fontSize: 'clamp(32px, 5.5vw, 72px)', lineHeight: 0.9 }}
            >
              Three years.
              <br />
              Five years.
              <br />
              <span className="text-accent">Still here.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
              When the business is bigger and the brand is stronger, Paibupai is still the advertising partner they
              trust.
            </p>
            <Link
              href="/#book"
              className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3 font-cabinet-grotesk text-sm font-bold tracking-[0.16em] text-white uppercase shadow-[0_0_24px_rgba(255,87,34,0.35)] transition hover:bg-[#ff6a3c]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Book Us
              <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <WorkReelModal reel={open ? asWorkReel(open) : null} onClose={() => setOpen(null)} />
    </>
  )
}
