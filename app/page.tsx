export const metadata = {
  title: 'Paibupai — Short-form video for Singapore business',
  description:
    'Singapore all-women advertising team. Short-form video for F&B, retail, real estate, automotive and founder brands. 60,000 films, 200 million views.',
}

import { ClientReviews, FeaturedBrand, NowFilming, PortfolioHero, PropertyHits, ViralHits } from '@/components/portfolio'
import PartnerLogos from '@/components/sections/PartnerLogos'
import WhoWeWorkWith from '@/components/sections/WhoWeWorkWith'
import FinalCta from '@/components/sections/FinalCta'

export default function Home() {
  return (
    <>
      <PortfolioHero />
      <NowFilming />
      <WhoWeWorkWith />
      <PartnerLogos />
      <FeaturedBrand />
      <ViralHits />
      <PropertyHits />
      <ClientReviews />
      <FinalCta />
    </>
  )
}
