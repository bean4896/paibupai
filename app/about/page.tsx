export const metadata = {
  title: 'About - Paibupai',
  description:
    'Paibupai was founded in 2022 by Muxin. A Singapore in-house team making commercially useful short-form video — hits and business.',
}

import { AboutVerticals, FounderLetter } from '@/components/about'

export default function AboutPage() {
  return (
    <>
      <FounderLetter />
      <AboutVerticals />
    </>
  )
}
