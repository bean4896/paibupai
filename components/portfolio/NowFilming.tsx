import Image from 'next/image'

export default function NowFilming() {
  return (
    <section className="relative isolate min-h-[70vh] overflow-hidden md:min-h-[90vh]">
      <Image
        src="/sgbg.png"
        alt="Marina Bay, Singapore"
        fill
        priority
        sizes="100vw"
        quality={90}
        className="object-cover object-[center_70%]"
      />
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/40" />

      <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-start px-5 pt-8 pb-8 sm:px-8 md:min-h-[90vh] md:justify-end md:pt-14 md:pb-14">
        <div className="pb-4 md:pb-8">
          <Image
            src="/logo_paibupai.png"
            alt="Paibupai"
            width={200}
            height={200}
            className="h-14 w-auto object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)] md:h-20"
          />
          <h2
            className="font-cabinet-grotesk mt-6 max-w-[14ch] font-extrabold tracking-[-0.045em] text-white uppercase"
            style={{ fontSize: 'clamp(28px, 7vw, 72px)', lineHeight: 0.92 }}
          >
            Based in Singapore.
            <br />
            <span className="text-accent">Always within reach.</span>
          </h2>
        </div>
      </div>
    </section>
  )
}
