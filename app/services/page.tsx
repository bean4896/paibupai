export const metadata = {
  title: 'Our Service - Paibupai',
  description:
    'Singapore content strategy, video production and social media marketing. Strategy before shooting. 5 years in Singapore, 300+ businesses served.',
}

import HeroBanner from '@/components/hero-banner'
import { TEAM_BANNER_ASPECT, teamBanners } from '@/data/team-photos'
import {
  AnnualPartnership,
  FinalCta,
  ServicesMatrix,
  StrategyCore,
  TailoredSolutions,
  PartnerLogos,
  WhyPaibupai,
  Workflow,
  VideoShowcase,
} from '@/components/sections'
import TeamClients from '@/components/services/TeamClients'

export default function ServicesPage() {
  return (
    <>
      <HeroBanner banners={teamBanners} aspectClass={TEAM_BANNER_ASPECT} label="Our team with clients" />
      <VideoShowcase />
      <ServicesMatrix />
      <PartnerLogos />
      <StrategyCore />
      <TailoredSolutions />
      <Workflow />
      <AnnualPartnership />
      <TeamClients />
      <WhyPaibupai />
      <FinalCta />
    </>
  )
}
