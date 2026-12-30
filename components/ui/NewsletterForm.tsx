'use client'

import { FormEvent, useState } from 'react'

const NEWSLETTER_EMAIL = 'paibupai.sg@gmail.com'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const address = email.trim()
    if (!address) return
    const subject = encodeURIComponent('Newsletter subscribe')
    const body = encodeURIComponent(`Please add me to the Paibupai newsletter.\n\nEmail: ${address}`)
    window.location.href = `mailto:${NEWSLETTER_EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 flex w-full max-w-sm overflow-hidden rounded-full border border-white/15 bg-white/5">
      <label className="sr-only" htmlFor="newsletter-email">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email Address"
        className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-white outline-none placeholder:text-zinc-500"
      />
      <button
        type="submit"
        className="shrink-0 bg-accent px-4 py-2.5 text-[11px] font-bold tracking-[0.14em] text-white uppercase transition hover:bg-[#ff6a3c]"
      >
        Subscribe
      </button>
    </form>
  )
}
