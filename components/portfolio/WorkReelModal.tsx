'use client'

import { useEffect, useRef, useState } from 'react'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { youtubeEmbed, youtubeThumb, type WorkReel } from '@/data/work-reels'

function sendCommand(iframe: HTMLIFrameElement | null, func: string) {
  iframe?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*')
}

export default function WorkReelModal({
  reel,
  onClose,
}: {
  reel: WorkReel | null
  onClose: () => void
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [playing, setPlaying] = useState(true)
  const [origin, setOrigin] = useState('')

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  useEffect(() => {
    setPlaying(true)
  }, [reel?.id])

  const toggle = () => {
    if (playing) {
      sendCommand(iframeRef.current, 'pauseVideo')
      setPlaying(false)
    } else {
      sendCommand(iframeRef.current, 'playVideo')
      setPlaying(true)
    }
  }

  return (
    <Dialog open={Boolean(reel)} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" aria-hidden="true" />
      <div className="fixed inset-0 grid place-items-center p-4">
        <DialogPanel className="relative aspect-[9/16] h-[min(88vh,760px)] max-h-[88vh] max-w-[min(100%,420px)] overflow-hidden rounded-2xl border border-white/10 bg-black text-white">
          {reel ? (
            <>
              <iframe
                ref={iframeRef}
                key={reel.youtubeId + reel.id}
                src={origin ? youtubeEmbed(reel.youtubeId, origin) : undefined}
                title={reel.title}
                allow="autoplay; encrypted-media"
                className="pointer-events-none absolute left-0 w-full max-w-none border-0"
                style={{ height: '136%', top: '-10%' }}
              />

              <button
                type="button"
                onClick={toggle}
                className="absolute inset-0 z-[1]"
                aria-label={playing ? `Pause ${reel.title}` : `Play ${reel.title}`}
              />

              {!playing ? (
                <div className="pointer-events-none absolute inset-0 z-[2] bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={youtubeThumb(reel.youtubeId)}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 text-black">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                </div>
              ) : null}

              <button
                type="button"
                onClick={onClose}
                className="absolute top-3 right-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/70 text-lg leading-none text-white backdrop-blur-sm transition hover:bg-black"
                aria-label="Close"
              >
                ×
              </button>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] bg-gradient-to-t from-black/90 via-black/55 to-transparent px-4 pt-14 pb-4">
                <p className="text-[10px] tracking-[0.18em] text-accent uppercase">{reel.client}</p>
                <DialogTitle className="font-cabinet-grotesk mt-1 text-base font-bold tracking-tight">
                  {reel.title}
                </DialogTitle>
                {reel.views ? (
                  <p className="mt-1 text-xs font-semibold">
                    {reel.views}
                    {reel.platform ? ` · ${reel.platform}` : ''}
                  </p>
                ) : null}
                {reel.disclaimer ? (
                  <p className="mt-2 text-[10px] leading-relaxed text-white/70">{reel.disclaimer}</p>
                ) : null}
              </div>
            </>
          ) : null}
        </DialogPanel>
      </div>
    </Dialog>
  )
}
