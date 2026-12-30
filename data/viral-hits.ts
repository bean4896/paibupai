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
    id: 'cheng-ji',
    youtubeId: 'CBgkTBCMpzw',
    name: 'Cheng Ji',
    theme: 'The old flavour',
    views: '780K',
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
    name: 'KHL',
    theme: 'Team film',
    views: '350K',
  },
  {
    id: 'myseat',
    youtubeId: 'uwOwj1N3d9w',
    name: 'Myseat',
    theme: 'Solid wood furniture',
    views: '240K',
  },
  {
    id: 'skylink-byd',
    youtubeId: '6aGaqOsMg6Y',
    name: 'Skylink',
    theme: 'Automotive',
    views: '160K',
  },
  {
    id: 'swee-heng',
    youtubeId: '_fpd7ghiZ6Q',
    name: 'Swee Heng',
    theme: 'Founder IP',
    views: '300K',
  },
  {
    id: 'hua-xia-tcm',
    youtubeId: 'D8ocSrAaeEM',
    name: 'Hua Xia TCM',
    theme: 'Founder IP',
    views: '260K',
  },
  {
    id: 'o2omni',
    youtubeId: 'pCWBJSDZHFE',
    name: 'O2Omni',
    theme: "How many oxygen chambers at Director Lim's?",
    views: '168K',
  },
]
