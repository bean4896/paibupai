export type WorkReel = {
  id: string
  youtubeId: string
  client: string
  title: string
  views?: string
  platform?: string
  disclaimer?: string
}

export const CISEERN_DISCLAIMER =
  'This film was produced independently for Ciseern. It is not affiliated with, commissioned by, endorsed by, or otherwise connected to MyNiceHomeGallery.'

export const workReels: WorkReel[] = [
  {
    id: 'sheng-siong-opening',
    youtubeId: 'CVCRRIqir-k',
    client: 'Sheng Siong',
    title: 'Sheng Siong, always nearby — opening film',
    views: '1.68M views',
  },
  {
    id: 'cheng-ji',
    youtubeId: 'CBgkTBCMpzw',
    client: 'Cheng Ji Seafood',
    title: 'The old flavour',
    views: '1.8M views',
  },
  {
    id: 'charcoal-roasted',
    youtubeId: 'P0v1xr4VygQ',
    client: 'Charcoal Roasted Delights',
    title: '17 years as head chef',
    views: '2M views',
  },
  {
    id: 'br-face',
    youtubeId: 'vlHSi9XXxzQ',
    client: 'BR',
    title: 'That face',
    views: '3.5M views',
    platform: 'Xiaohongshu',
  },
  {
    id: 'ciseern-find',
    youtubeId: 'H8KZNjuAx-A',
    client: 'Ciseern',
    title: 'Interior design — find Ciseern',
    views: '118K views',
    disclaimer: CISEERN_DISCLAIMER,
  },
  {
    id: 'butter-cream',
    youtubeId: 'vW7G6i7cspA',
    client: 'Butter & Cream',
    title: 'The queue never ends',
    views: '218K views',
  },
  {
    id: 'sheng-siong-founder',
    youtubeId: 'EbOghObZiJk',
    client: 'Sheng Siong',
    title: 'Sheng Siong Group founder IP',
    views: '2.65M views',
  },
  {
    id: 'myseat',
    youtubeId: 'uwOwj1N3d9w',
    client: 'Myseat',
    title: 'Solid wood furniture',
  },
  {
    id: 'ciseern-interior',
    youtubeId: '9L250-c4fjo',
    client: 'Ciseern',
    title: 'Interior design and renovation',
    disclaimer: CISEERN_DISCLAIMER,
  },
  {
    id: 'honest-crafters',
    youtubeId: 'R19AlGOKpgM',
    client: 'Honest Crafters',
    title: 'Founder',
  },
  {
    id: 'khl-printing',
    youtubeId: 'QD1KN8YD2ug',
    client: 'KHL Printing',
    title: 'Founder IP',
  },
  {
    id: 'eric-tracy',
    youtubeId: 'nk4iiQUVyBA',
    client: 'Eric Tracy, ERA',
    title: 'Closing deals over a meal',
  },
  {
    id: 'sn-real-estate',
    youtubeId: 'gu-Afp9oDjA',
    client: 'SN Real Estate',
    title: 'SN Real Estate',
  },
  {
    id: 'englander',
    youtubeId: 'AjvW46uii1w',
    client: 'Englander',
    title: 'Second-generation boss',
  },
  {
    id: 'eaim',
    youtubeId: '8pstYlUWy9k',
    client: 'East Asia Institute of Management',
    title: 'EAIM',
  },
  {
    id: 'evergreen-kuan',
    youtubeId: 't-QQpj3oes4',
    client: 'Evergreen Kuan',
    title: 'Founder IP',
    views: '115K views',
  },
  {
    id: 'interior-haus',
    youtubeId: '52dHp33Qwp0',
    client: 'The Interior Haus',
    title: 'Founder',
  },
  {
    id: 'skylink',
    youtubeId: 'P8xM2gcw_CA',
    client: 'Skylink Holdings Limited',
    title: 'New energy vehicles',
  },
  {
    id: 'edu-experience',
    youtubeId: 'HZLeT6LTSEw',
    client: 'The Edu Experience',
    title: 'Unlimited tuition',
  },
  {
    id: 'sheng-siong-pwp',
    youtubeId: 'QsC-avtmtAY',
    client: 'Sheng Siong',
    title: 'PWP series',
  },
  {
    id: 'alluora',
    youtubeId: 'v-8-SGxYCrw',
    client: 'Alluora',
    title: 'Co-founder',
  },
  {
    id: 'metapod',
    youtubeId: 'yKmGgq4jlJg',
    client: 'Metapod SG',
    title: 'Product short',
  },
  {
    id: 'wu-ming',
    youtubeId: 'azhgSs9tJes',
    client: 'Wu Ming Hainanese Chicken Rice',
    title: 'Founder IP',
  },
  {
    id: 'crown-interior',
    youtubeId: 'TJvc0oSQCnc',
    client: 'Crown Interior Design',
    title: 'Founder IP',
  },
  {
    id: 'th-elephant',
    youtubeId: 'LTY4c3wFs2s',
    client: 'TH Elephant',
    title: 'Founder IP — head spa',
  },
  {
    id: 'le-home',
    youtubeId: 'mjvw8p5_-lU',
    client: 'LE HOME INTERIOR',
    title: 'LE HOME INTERIOR',
  },
  {
    id: 'food-space',
    youtubeId: 'ikGBAE45L70',
    client: 'Paibupai',
    title: 'Food and space, for Instagram Reels',
  },
  {
    id: 'zhuangbuzhuang',
    youtubeId: 'oPOFxkzCfMo',
    client: 'Zhuangbuzhuang',
    title: 'Lightbox and shopfront signs',
  },
]

export function youtubeThumb(id: string, size: 'max' | 'hq' | 'mq' = 'hq') {
  if (size === 'max') return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`
  if (size === 'mq') return `https://i.ytimg.com/vi/${id}/mqdefault.jpg`
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
}

export function youtubeEmbed(
  id: string,
  origin = '',
  options?: { mute?: boolean; loop?: boolean; controls?: boolean }
) {
  const params = new URLSearchParams({
    autoplay: '1',
    mute: options?.mute ? '1' : '0',
    controls: options?.controls ? '1' : '0',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
    iv_load_policy: '3',
    fs: options?.controls ? '1' : '0',
    disablekb: options?.controls ? '0' : '1',
    enablejsapi: '1',
    cc_load_policy: '0',
  })
  if (options?.loop) {
    params.set('loop', '1')
    params.set('playlist', id)
  }
  if (origin) {
    params.set('origin', origin)
    params.set('widget_referrer', origin)
  }
  return `https://www.youtube.com/embed/${id}?${params.toString()}`
}
