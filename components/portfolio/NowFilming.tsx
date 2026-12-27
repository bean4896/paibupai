import Image from 'next/image'

export default function NowFilming() {
  return (
    <section className="relative isolate min-h-[78vh] overflow-hidden md:min-h-[90vh]">
      <Image
        src="/singapore-marina-bay.jpg"
        alt="Marina Bay, Singapore"
        fill
        priority
        sizes="100vw"
        quality={90}
        className="object-cover object-[center_40%]"
      />
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/40" />

      <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl flex-col px-5 py-10 sm:px-8 md:min-h-[90vh] md:py-14">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_#FF5722]" />
            <p className="font-mono text-[10px] tracking-[0.28em] text-white/80 uppercase md:text-xs">
              Now filming in
            </p>
          </div>
          <p className="rounded-full border border-white/20 bg-black/35 px-3 py-1.5 font-mono text-[9px] tracking-[0.22em] text-white/80 uppercase backdrop-blur-sm md:px-4 md:text-[10px]">
            Short-form. Filmed by Paibupai.
          </p>
        </div>

        <div className="mt-16 md:mt-24 lg:mt-28">
          <p className="font-cabinet-grotesk text-[28px] font-extrabold tracking-[0.22em] text-white uppercase md:text-4xl">
            Paibupai
          </p>
          <h2
            className="font-cabinet-grotesk mt-7 font-extrabold tracking-[-0.045em] text-white uppercase"
            style={{ fontSize: 'clamp(32px, 5.4vw, 76px)', lineHeight: 0.9 }}
          >
            Singapore&apos;s all-women
            <br />
            <span className="text-accent">short-form team.</span>
          </h2>
          <p className="mt-5 text-sm text-white/70 md:text-[15px]">Marina Bay, Singapore.</p>
        </div>
      </div>
    </section>
  )
}
