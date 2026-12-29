'use client'

import BookingForm from '@/components/booking/BookingForm'
import Reveal, { Container } from './Reveal'

export default function FinalCta() {
  return (
    <section className="scroll-mt-28 bg-cream py-20 md:py-28" id="book">
      <Container>
        <Reveal>
          <h2
            className="font-cabinet-grotesk max-w-[12ch] font-extrabold tracking-[-0.045em] text-ink uppercase"
            style={{ fontSize: 'clamp(32px, 7vw, 64px)', lineHeight: 0.9 }}
          >
            Your competitors
            <br />
            <span className="text-accent">are already filming.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
            Book a time. We&apos;ll tell you what to shoot.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <BookingForm />
        </Reveal>
      </Container>
    </section>
  )
}
