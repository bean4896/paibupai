'use client'

import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { youtubeEmbed, type WorkReel } from '@/data/work-reels'

export default function WorkReelModal({
  reel,
  onClose,
}: {
  reel: WorkReel | null
  onClose: () => void
}) {
  const origin = typeof window !== 'undefined' ? window.location.origin : ''

  return (
    <Dialog open={Boolean(reel)} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" aria-hidden="true" />
      <div className="fixed inset-0 grid place-items-center p-4">
        <DialogPanel className="relative aspect-[9/16] h-[min(88vh,760px)] max-h-[88vh] max-w-[min(100%,420px)] overflow-hidden rounded-2xl border border-white/10 bg-black text-white">
          {reel && origin ? (
            <>
              <iframe
                key={reel.youtubeId + reel.id}
                src={youtubeEmbed(reel.youtubeId, origin, { controls: true })}
                title={reel.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />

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
