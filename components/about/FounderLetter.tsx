'use client'

import { useEffect, useRef, useState } from 'react'
import Reveal from '@/components/sections/Reveal'
import { FOUNDER_VIDEO_ID, founderLetter, founderStats } from '@/data/about'

function founderEmbed(origin: string) {
  const params = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
    enablejsapi: '1',
    loop: '1',
    playlist: FOUNDER_VIDEO_ID,
  })
  if (origin) {
    params.set('origin', origin)
    params.set('widget_referrer', origin)
  }
  return `https://www.youtube.com/embed/${FOUNDER_VIDEO_ID}?${params.toString()}`
}

function sendCommand(iframe: HTMLIFrameElement | null, func: string) {
  iframe?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*')
}

function FounderFilm() {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [origin, setOrigin] = useState('')
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  const unmute = () => {
    sendCommand(iframeRef.current, 'unMute')
    sendCommand(iframeRef.current, 'playVideo')
    setMuted(false)
  }

  const mute = () => {
    sendCommand(iframeRef.current, 'mute')
    setMuted(true)
  }

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] bg-black ring-1 ring-white/10">
      <div className="relative aspect-video">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://i.ytimg.com/vi/${FOUNDER_VIDEO_ID}/maxresdefault.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        {origin ? (
          <iframe
            ref={iframeRef}
            src={founderEmbed(origin)}
            title="Muxin, founder of Paibupai"
            allow="autoplay; encrypted-media"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : null}
        <button
          type="button"
          onClick={muted ? unmute : mute}
          className="absolute inset-0 z-[1]"
          aria-label={muted ? 'Unmute founder film' : 'Mute founder film'}
        />
      </div>
      <button
        type="button"
        onClick={muted ? unmute : mute}
        className="absolute right-4 bottom-4 z-[2] inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/70 px-3.5 py-1.5 text-[11px] tracking-[0.16em] text-white uppercase backdrop-blur-sm transition hover:bg-black"
      >
        {muted ? 'Click for sound' : 'Sound on'}
      </button>
    </div>
  )
}

export default function FounderLetter() {
  return (
    <section className="bg-cream pt-12 pb-20 md:pt-16 md:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-5 flex items-center gap-3">
            <span className="inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_#FF5722]" />
            <p className="font-mono text-xs tracking-[0.25em] text-zinc-400 uppercase">{founderLetter.eyebrow}</p>
          </div>
          <h1
            className="font-cabinet-grotesk max-w-[16ch] font-extrabold tracking-[-0.045em] text-white uppercase"
            style={{ fontSize: 'clamp(40px, 8vw, 96px)', lineHeight: 0.86 }}
          >
            Why I started
            <br />
            <span className="text-accent">Paibupai.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 md:mt-14">
          <FounderFilm />
        </Reveal>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.75fr)] md:items-start md:gap-16">
          <Reveal>
            <p className="text-[11px] tracking-[0.22em] text-accent uppercase">Why I started Paibupai</p>
            <div className="mt-6 space-y-5 text-[15px] leading-[1.75] text-zinc-300 md:text-base">
              {founderLetter.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="font-cabinet-grotesk text-xl font-extrabold tracking-tight text-white uppercase">
                {founderLetter.founder}
              </p>
              <p className="mt-1 text-sm text-muted">{founderLetter.role}</p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:sticky md:top-28">
            <div className="rounded-[1.75rem] border border-white/8 bg-warm p-6 md:p-8">
              <p className="font-cabinet-grotesk text-2xl font-extrabold tracking-tight text-white md:text-[28px] md:leading-[1.15]">
                {founderLetter.close[0]}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">{founderLetter.close[1]}</p>
              <p className="mt-3 text-sm font-semibold text-accent">{founderLetter.close[2]}</p>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-3">
              {founderStats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/8 bg-warm px-4 py-4">
                  <dt className="text-[10px] tracking-[0.18em] text-zinc-500 uppercase">{stat.label}</dt>
                  <dd className="font-cabinet-grotesk mt-1 text-2xl font-extrabold text-white">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
