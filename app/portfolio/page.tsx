export const metadata = {
  title: 'Our Work - Paibupai',
  description:
    'Short-form video for business. 60,000 videos produced, 400+ local brand partners, 100+ personal brands. Singapore all-women advertising team.',
}

import { ClientReviews, FeaturedBrand, NowFilming, PortfolioHero, PropertyHits, ViralHits } from '@/components/portfolio'
import PartnerLogos from '@/components/sections/PartnerLogos'
import WhoWeWorkWith from '@/components/sections/WhoWeWorkWith'

export default function PortfolioPage() {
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
    </>
  )
}
