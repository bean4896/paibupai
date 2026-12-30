'use client'

import Reveal, { Container } from './Reveal'

export default function WhoWeWorkWith() {
  return (
    <section className="scroll-mt-28 bg-cream pt-16 pb-24 md:pt-28 md:pb-36" id="clients">
      <Container>
        <Reveal>
          <h2
            className="font-cabinet-grotesk max-w-[12ch] font-extrabold tracking-[-0.045em] text-white uppercase"
            style={{ fontSize: 'clamp(32px, 7vw, 80px)', lineHeight: 0.9 }}
          >
            They could hire anyone.
            <br />
            <span className="text-accent">They hired us.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-lg">
            We help you take your first step into short-form video. We don&apos;t expect you to need us forever, but
            whenever you do, we&apos;ll be here.
          </p>
          <p className="mt-8 font-cabinet-grotesk text-xl font-extrabold tracking-tight text-white uppercase md:text-3xl">
            Need short videos?
            <br />
            <span className="text-accent">We&apos;ve got you covered.</span>
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
