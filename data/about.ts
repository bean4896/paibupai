import { CISEERN_DISCLAIMER } from './work-reels'

export const FOUNDER_VIDEO_ID = 'bzqnhD4R5R4'

export const founderLetter = {
  eyebrow: 'About · Founded 2022',
  founder: 'Muxin',
  role: 'Founder of Paibupai Media',
  paragraphs: [
    'In the years I spent in advertising in Singapore, I watched too many businesses spend real money on marketing. They got beautiful decks, polished films, numbers that looked fine — and still did not solve the actual business problem.',
    'I started Paibupai for a simple reason: put advertising back on commercial value. Help a company build its brand in a way that lasts — long-term, consistent, and effective.',
    'We have worked with hundreds of local businesses, and walked with Chinese brands into the Singapore market. Along the way we have been recognised, and we have been complained about. Every piece of feedback sent us back to the service, the content, and the way we work.',
    'We have made about 60,000 films, with more than 200 million views. Those numbers matter less to me than this: can our clients, by showing up with content, become known, trusted, and chosen.',
    'A viral hit is not hard, once. What is hard is showing up every week, every month, every year, making commercially useful content for the same brand.',
    'So we built our own full-time local team — camera, strategy, edit, and social operations — and we keep tightening the client and delivery system. From brief to shoot to publish, someone owns each step.',
    'We are not here to please a client with pretty metrics, or to finish a package and walk away.',
    'I would rather that three years, five years from now, when the business is bigger and the brand is stronger, Paibupai is still the advertising partner they trust.',
    'That is why Paibupai exists.',
  ],
  close: [
    'Hits and business.',
    'Traffic that earns. Content that moves the business.',
    'Not only serving clients — helping them win.',
  ],
} as const

export const founderStats = [
  { value: '2022', label: 'Founded' },
  { value: '60,000', label: 'Films made' },
  { value: '200M+', label: 'Views' },
  { value: '400+', label: 'Local brands' },
] as const

export type AboutShot = {
  id: string
  youtubeId: string
  client?: string
  title?: string
  views?: string
  platform?: string
  disclaimer?: string
}

export type AboutVertical = {
  id: string
  eyebrow: string
  title: string
  accent: string
  copy: string
  films: AboutShot[]
}

export const aboutVerticals: AboutVertical[] = [
  {
    id: 'property',
    eyebrow: 'Property · Social',
    title: 'We shoot for',
    accent: 'property agents.',
    copy: 'Agents people remember. Listings that move.',
    films: [
      { id: 'kelvin-neo', youtubeId: 'SqMTsLT80B8', client: 'Kelvin Neo', title: 'Run · ERA' },
      { id: 'eric-tracy', youtubeId: 'zMEHbyyH20E', client: 'Eric Tracy', title: 'ERA property' },
      { id: 'venus-tan', youtubeId: 'gu-Afp9oDjA', client: 'Venus Tan Hui Sin', title: 'SN Real Estate' },
      { id: 'property-matchmakers', youtubeId: 'Fulodzx0AXs', client: 'Property Matchmakers', title: 'ERA property' },
    ],
  },
  {
    id: 'fnb',
    eyebrow: 'F&B · Social',
    title: 'We shoot',
    accent: 'food that sells.',
    copy: 'Kitchens, queues, founder chefs — content that fills tables.',
    films: [
      { id: 'cheng-ji', youtubeId: 'CBgkTBCMpzw', client: 'Cheng Ji Seafood', title: 'The old flavour', views: '1.8M views' },
      { id: 'charcoal', youtubeId: 'P0v1xr4VygQ', client: 'Charcoal Roasted Delights', title: '17 years as head chef', views: '2M views' },
      { id: 'butter-cream', youtubeId: 'vW7G6i7cspA', client: 'Butter & Cream', title: 'The queue never ends', views: '218K views' },
      { id: 'wu-ming', youtubeId: 'azhgSs9tJes', client: 'Wu Ming Hainanese Chicken Rice', title: 'Founder IP' },
      { id: 'food-space', youtubeId: 'ikGBAE45L70', client: 'Paibupai', title: 'Food and space' },
    ],
  },
  {
    id: 'auto',
    eyebrow: 'Automotive · Dealers',
    title: 'We shoot for',
    accent: 'car dealers.',
    copy: 'New energy, showroom, the question that makes someone walk in.',
    films: [
      { id: 'skylink-holdings', youtubeId: 'P8xM2gcw_CA', client: 'Skylink Holdings', title: 'New energy vehicles' },
      { id: 'skylink-byd', youtubeId: '6aGaqOsMg6Y', client: 'Skylink', title: 'Would you pick BYD?', views: '160K views' },
      { id: 'auto-a', youtubeId: 'LRc93xx42_U' },
      { id: 'auto-b', youtubeId: 'CSKUdtETx8Q' },
    ],
  },
  {
    id: 'beauty',
    eyebrow: 'Hair · Beauty · TCM',
    title: 'We shoot hair,',
    accent: 'beauty and TCM.',
    copy: 'Faces, founder IP, treatments people actually book.',
    films: [
      { id: 'beauty-salon', youtubeId: 'HUH0kOcb6Do' },
      { id: 'alluora', youtubeId: 'v-8-SGxYCrw', client: 'Alluora', title: 'Co-founder' },
      { id: 'th-elephant', youtubeId: 'LTY4c3wFs2s', client: 'TH Elephant', title: 'Founder IP — head spa' },
      { id: 'hua-xia', youtubeId: 'D8ocSrAaeEM', client: 'Hua Xia TCM', title: 'Founder IP', views: '260K views' },
      { id: 'br-face', youtubeId: 'vlHSi9XXxzQ', client: 'BR', title: 'That face', views: '3.5M views', platform: 'Xiaohongshu' },
    ],
  },
  {
    id: 'contractors',
    eyebrow: 'Trade · Contractors',
    title: 'We shoot for',
    accent: 'contractors.',
    copy: 'Signage, furniture, interior, print — the people who build the shop.',
    films: [
      { id: 'zhuangbuzhuang', youtubeId: 'oPOFxkzCfMo', client: 'Zhuangbuzhuang', title: 'Lightbox and shopfront signs' },
      { id: 'myseat', youtubeId: 'uwOwj1N3d9w', client: 'Myseat', title: 'Solid wood furniture' },
      {
        id: 'ciseern',
        youtubeId: '9L250-c4fjo',
        client: 'Ciseern',
        title: 'Interior design and renovation',
        disclaimer: CISEERN_DISCLAIMER,
      },
      { id: 'honest-crafters', youtubeId: 'R19AlGOKpgM', client: 'Honest Crafters', title: 'Founder' },
      { id: 'khl-printing', youtubeId: 'QD1KN8YD2ug', client: 'KHL Printing', title: 'Founder IP' },
      { id: 'evergreen-kuan', youtubeId: 't-QQpj3oes4', client: 'Evergreen Kuan', title: 'Founder IP', views: '115K views' },
      { id: 'crown-interior', youtubeId: 'TJvc0oSQCnc', client: 'Crown Interior Design', title: 'Founder IP' },
    ],
  },
  {
    id: 'retail',
    eyebrow: 'Retail · Stores',
    title: 'We shoot for',
    accent: 'retail stores.',
    copy: 'Openings, promotions, the film that makes someone walk in.',
    films: [
      {
        id: 'sheng-siong-opening',
        youtubeId: 'CVCRRIqir-k',
        client: 'Sheng Siong',
        title: 'Always nearby — opening film',
        views: '1.68M views',
      },
      { id: 'sheng-siong-pwp', youtubeId: 'QsC-avtmtAY', client: 'Sheng Siong', title: 'PWP series' },
    ],
  },
  {
    id: 'manufacturing',
    eyebrow: 'Factory · Manufacturing',
    title: 'We shoot',
    accent: 'the factory floor.',
    copy: 'Teams, process, the people behind the product.',
    films: [
      { id: 'khl-team', youtubeId: '0nVbfZ88kmw', client: 'KHL', title: 'Team film', views: '3.5M views' },
      { id: 'mfg-zhuangbuzhuang', youtubeId: 'oPOFxkzCfMo', client: 'Zhuangbuzhuang', title: 'Lightbox and shopfront signs' },
      { id: 'mfg-myseat', youtubeId: 'uwOwj1N3d9w', client: 'Myseat', title: 'Solid wood furniture' },
      { id: 'swee-heng', youtubeId: '_fpd7ghiZ6Q', client: 'Swee Heng', title: 'Founder IP', views: '300K views' },
      { id: 'mfg-a', youtubeId: 'tPGY2eBY3r0' },
      { id: 'mfg-b', youtubeId: 'vJsDeZZZ7nE' },
    ],
  },
  {
    id: 'personal',
    eyebrow: 'Founder IP · Personal brand',
    title: 'We shoot',
    accent: 'personal brands.',
    copy: 'The person is the brand. Camera without the performance.',
    films: [
      { id: 'pb-cheng-ji', youtubeId: 'CBgkTBCMpzw', client: 'Cheng Ji Seafood', title: 'The old flavour', views: '9.8M views' },
      { id: 'pb-charcoal', youtubeId: 'JUYs4zZpebk', client: 'Charcoal Roasted Delights', title: 'Me and my brother' },
      { id: 'pb-skylink-byd', youtubeId: '6aGaqOsMg6Y', client: 'Skylink', title: 'Would you pick BYD?', views: '160K views' },
      { id: 'pb-alluora', youtubeId: 'v-8-SGxYCrw', client: 'Alluora', title: 'Co-founder' },
      { id: 'pb-le-home', youtubeId: 'mjvw8p5_-lU', client: 'LE HOME INTERIOR', title: 'LE HOME INTERIOR' },
      { id: 'pb-interior-haus', youtubeId: '52dHp33Qwp0', client: 'The Interior Haus', title: 'Founder' },
      { id: 'pb-skylink', youtubeId: 'P8xM2gcw_CA', client: 'Skylink Holdings', title: 'New energy vehicles' },
    ],
  },
]
