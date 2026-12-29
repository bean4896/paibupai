import type { BannerSlide } from '@/lib/banners/types'

export const TEAM_BANNER_ASPECT = 'aspect-[2048/1527]'

export const teamBanners: BannerSlide[] = [1, 2, 3, 4, 5, 6].map((n) => ({
  id: `team-${n}`,
  src: `/team/team${n}.jpg`,
  alt: 'Paibupai team with clients',
  href: '#book',
}))
