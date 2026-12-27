'use client'

import { useEffect, useRef, useState } from 'react'
import Reveal from '@/components/sections/Reveal'
import { youtubeEmbed } from '@/data/work-reels'

const VIDEO_ID = 'EbOghObZiJk'

function sendCommand(iframe: HTMLIFrameElement | null, func: string) {
  iframe?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*')
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-[min(100%,320px)] md:w-[340px]">
      <div className="rounded-[1.75rem] border-[6px] border-zinc-500 bg-black p-[3px] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[1.25rem] bg-black">{children}</div>
      </div>
    </div>
  )
}

function PhoneVideo() {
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
    <div className="relative">
      <PhoneFrame>
        <iframe
          ref={iframeRef}
          src={origin ? youtubeEmbed(VIDEO_ID, origin, { mute: true, loop: true }) : undefined}
          title="Sheng Siong Group founder IP"
          allow="autoplay; encrypted-media"
          className="pointer-events-none absolute inset-0 h-full w-full border-0"
        />
        <button
          type="button"
          onClick={muted ? unmute : mute}
          className="absolute inset-0 z-[1]"
          aria-label={muted ? 'Unmute video' : 'Mute video'}
        />
      </PhoneFrame>

      <button
        type="button"
        onClick={muted ? unmute : mute}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-black/70 px-4 py-2 text-[11px] tracking-[0.16em] text-white uppercase transition hover:bg-black"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {muted ? (
            <path d="M4 9v6h4l5 5V4L8 9H4zm12.5 3c0-1.8-1-3.3-2.5-4v8c1.5-.7 2.5-2.2 2.5-4z" />
          ) : (
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.8-1-3.3-2.5-4v8c1.5-.7 2.5-2.2 2.5-4zM16 6.3v1.5c2.9.9 5 3.5 5 6.7s-2.1 5.8-5 6.7v1.5c3.7-1 6.5-4.4 6.5-8.2S19.7 7.3 16 6.3z" />
          )}
        </svg>
        {muted ? 'Click for sound' : 'Sound on'}
      </button>
    </div>
  )
}

export default function FeaturedBrand() {
  return (
    <section className="relative bg-cream py-20 md:py-28">
      <span className="pointer-events-none absolute top-[42%] left-[46%] hidden h-1.5 w-1.5 rounded-full bg-accent md:block" />
      <span className="pointer-events-none absolute right-[38%] bottom-[22%] hidden h-1.5 w-1.5 rounded-full bg-accent md:block" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10 lg:gap-16">
          <Reveal>
            <div className="mb-5 flex items-center gap-3">
              <span className="inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_#FF5722]" />
              <p className="font-cabinet-grotesk text-sm font-bold tracking-[0.18em] text-white uppercase">
                Sheng Siong
              </p>
              <svg className="h-4 w-4 text-accent" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 1 0 .01 20.01A10 10 0 0 0 12 2zm-1.2 14.4-3.7-3.7 1.4-1.4 2.3 2.3 5-5 1.4 1.4-6.4 6.4z" />
              </svg>
            </div>
            <p className="text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
              Supermarket · Singapore · Lim Hock Chee
            </p>

            <p className="mt-8 text-xl font-medium tracking-tight text-zinc-300 md:text-2xl">324K followers.</p>
            <p
              className="font-cabinet-grotesk font-extrabold tracking-[-0.05em] text-white"
              style={{ fontSize: 'clamp(56px, 8.5vw, 108px)', lineHeight: 0.84 }}
            >
              20.27M
            </p>
            <p className="mt-3 font-cabinet-grotesk text-2xl font-extrabold tracking-tight text-white uppercase md:text-4xl">
              Views in{' '}
              <span className="inline-block rounded-[0.12em] bg-accent px-[0.18em] pb-[0.04em] text-white">
                founder IP
              </span>
              .
            </p>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted md:text-base">
              Lim Hock Chee is Managing Director and CEO of Sheng Siong Group — the person steering Singapore&apos;s
              supermarket chain, on camera as founder IP.
            </p>

            <div className="mt-8 max-w-md rounded-2xl border border-white/10 bg-[#111] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-white">
                shengsionsupermarket_official
                <svg className="h-3.5 w-3.5 text-[#3897f0]" viewBox="0 0 24 24" fill="currentColor" aria-label="Verified">
                  <path d="M12 2a10 10 0 1 0 .01 20.01A10 10 0 0 0 12 2zm-1.2 14.4-3.7-3.7 1.4-1.4 2.3 2.3 5-5 1.4 1.4-6.4 6.4z" />
                </svg>
              </p>
              <div className="mt-4 flex items-start gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/partner-ready/shengsiong.png"
                  alt=""
                  className="h-16 w-16 shrink-0 rounded-full bg-white object-contain p-1"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-white">Sheng Siong (Official)</p>
                  <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="font-cabinet-grotesk text-base font-bold text-white">2,019</p>
                      <p className="text-[10px] tracking-wide text-zinc-500 uppercase">Posts</p>
                    </div>
                    <div>
                      <p className="font-cabinet-grotesk text-base font-bold text-white">52K</p>
                      <p className="text-[10px] tracking-wide text-zinc-500 uppercase">Followers</p>
                    </div>
                    <div>
                      <p className="font-cabinet-grotesk text-base font-bold text-white">6</p>
                      <p className="text-[10px] tracking-wide text-zinc-500 uppercase">Following</p>
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[11px] tracking-wide text-zinc-500 uppercase">Supermarket</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Sheng Siong&apos;s official IG account. Founded by the Lim Brothers in 1985, today we operate over 70
                supermarkets in Singapore.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="mx-auto w-full max-w-[340px] shrink-0 md:mx-0">
            <PhoneVideo />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
