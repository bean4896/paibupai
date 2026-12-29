import { CISEERN_DISCLAIMER } from './work-reels'

export type ViralHit = {
  id: string
  youtubeId: string
  name: string
  theme: string
  views: string
  disclaimer?: string
}

export const viralHits: ViralHit[] = [
  {
    id: 'sheng-siong-opening',
    youtubeId: 'CVCRRIqir-k',
    name: 'Sheng Siong',
    theme: 'Grand opening',
    views: '2.86M',
  },
  {
    id: 'charcoal-roasted',
    youtubeId: 'JUYs4zZpebk',
    name: 'Charcoal Roasted Delights',
    theme: 'Me and my brother',
    views: '680K',
  },
  {
    id: 'ciseern-heard',
    youtubeId: 'CbNbMybUC_M',
    name: 'Ciseern',
    theme: 'Viral topics',
    views: '560K',
    disclaimer: CISEERN_DISCLAIMER,
  },
  {
    id: 'khl-team',
    youtubeId: '0nVbfZ88kmw',
    name: 'KHL Printing',
    theme: 'Manufacturing',
    views: '3.5M',
  },
  {
    id: 'skylink-byd',
    youtubeId: '6aGaqOsMg6Y',
    name: 'Skylink',
    theme: 'Automotive',
    views: '160K',
  },
]
