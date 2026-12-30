'use client'

import { DEFAULT_WHATSAPP_MESSAGE, whatsappUrl } from '@/lib/whatsapp'
import WhatsAppIcon from './WhatsAppIcon'

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 left-4 z-20 inline-flex items-center gap-2 rounded-full border-2 border-accent bg-[#25D366] px-4 py-3 text-white shadow-[0_12px_28px_rgba(37,211,102,0.35)] transition hover:scale-105 hover:bg-[#1ebe5d] md:bottom-6 md:left-6 md:px-5"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="font-cabinet-grotesk text-sm font-bold tracking-wide">WhatsApp</span>
    </a>
  )
}
