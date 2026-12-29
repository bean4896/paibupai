import Image from 'next/image'
import Reveal, { Container } from '@/components/sections/Reveal'

export default function TeamClients() {
  return (
    <section className="bg-cream py-16 md:py-28">
      <Container>
        <Reveal>
          <div className="mb-5 flex items-center gap-3">
            <span className="inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_#FF5722]" />
            <p className="font-mono text-xs tracking-[0.25em] text-zinc-400 uppercase">Our team · Our clients</p>
          </div>
          <h2
            className="font-cabinet-grotesk max-w-[14ch] font-extrabold tracking-[-0.045em] text-white uppercase"
            style={{ fontSize: 'clamp(32px, 7vw, 72px)', lineHeight: 0.9 }}
          >
            Our clients love us.
            <br />
            <span className="text-accent">We love them too.</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 md:text-base">
            More than just filming. We build relationships, grow together, and celebrate every success.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-warm md:aspect-[21/9]">
            <Image
              src="/static/banner3.jpg"
              alt="Paibupai with clients on set"
              fill
              className="object-cover object-center"
              sizes="(min-width: 1152px) 1120px, 100vw"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
