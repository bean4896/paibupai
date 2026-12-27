export const services = [
  {
    id: 'studio',
    number: '01',
    name: 'Paibupai Studio',
    en: 'Content Strategy & Video Production',
    value: 'We do not just shoot one video. We help clients keep content going, long term.',
    keywords: [
      'Brand Strategy',
      'Account Positioning',
      'Topic Planning',
      'Directing',
      'Scriptwriting',
      'Mobile Filming',
      'Editing',
      'Founder IP',
      'Corporate Brand Content',
      'Ad Short Videos',
    ],
  },
  {
    id: 'marketing',
    number: '02',
    name: 'Paibupai Marketing',
    en: 'Social Media Marketing & Management',
    value: 'Publishing is only the start. We help brands keep showing up — and stay remembered.',
    keywords: [
      'Social Publishing',
      'Account Management',
      'Content Calendar',
      'Captions',
      'Covers',
      'Platform Management',
      'Performance Review',
      'Brand Exposure',
    ],
    platforms: ['TikTok', 'Instagram', 'Facebook', 'Xiaohongshu', 'WeChat Channels'],
  },
  {
    id: 'live',
    number: '03',
    name: 'Live',
    en: 'Live Streaming',
    value: 'Live streaming as a repeatable content system, not a one-day event.',
    keywords: [
      'Live Planning',
      'Live Execution',
      'Product Lives',
      'Brand Lives',
      'Event Lives',
      'Live Clips',
    ],
  },
  {
    id: 'signage',
    number: '04',
    name: 'Paibupai Signage',
    en: 'Lightbox · Signboard · Offline Advertising',
    tagline: 'From Online Content to Offline Visibility.',
    value: 'When the online content is done, the brand still needs to be seen offline.',
    keywords: [
      'Lightboxes',
      'Signboards',
      'Mall Hoardings',
      'Storefront Ads',
      'Artwork',
      'Production',
      'Installation',
      'Dismantling',
    ],
  },
  {
    id: 'academy',
    number: '05',
    name: 'Academy',
    en: 'Training & Business Content Education',
    value: 'Leave content capability with the team, so the brand can keep producing on its own.',
    keywords: [
      'Founder IP Training',
      'Corporate Short-Video Training',
      'Mobile Filming Training',
      'Social Media Training',
      'In-house Content Team Building',
    ],
  },
] as const

export const shootReels = [
  {
    id: 'technique',
    title: 'Shooting technique',
    copy: 'Lighting, directing and on-set decisions — not lucky shots.',
  },
  {
    id: 'business',
    title: 'Business filming',
    copy: 'Product, service and next-step content that a customer can act on.',
  },
  {
    id: 'founder',
    title: 'Founder on camera',
    copy: 'IP that sounds like the person, not a script.',
  },
  {
    id: 'edit',
    title: 'Cut for the account',
    copy: 'Edits built for publishing, not for awards.',
  },
] as const

export const workflowSteps = [
  {
    id: 'strategy',
    en: 'STRATEGY',
    sub: 'Strategy',
    detail: 'Clarify brand, audience and content direction first.',
  },
  {
    id: 'script',
    en: 'SCRIPT',
    sub: 'Topics / Directing / Scripts',
    detail: 'Every piece of content has a purpose.',
  },
  {
    id: 'shoot',
    en: 'SHOOT',
    sub: 'Mobile Filming / Lighting',
    detail: 'On-set execution. Not luck.',
  },
  {
    id: 'edit',
    en: 'EDIT',
    sub: 'Editing / Packaging',
    detail: 'Edits serve the account, not awards.',
  },
  {
    id: 'publish',
    en: 'PUBLISH',
    sub: 'Social Publishing',
    detail: 'The right time, platform and cover.',
  },
  {
    id: 'operate',
    en: 'OPERATE',
    sub: 'Account Operations',
    detail: 'Show up consistently. Build memory.',
  },
  {
    id: 'review',
    en: 'REVIEW',
    sub: 'Review / Next Strategy',
    detail: 'Results decide what we shoot next.',
  },
] as const

export const audiences = [
  { id: 'corporate', label: 'Corporate Brands' },
  { id: 'sme', label: 'SMEs' },
  { id: 'chain', label: 'Chain Stores' },
  { id: 'fnb', label: 'F&B' },
  { id: 'real-estate', label: 'Real Estate' },
  { id: 'founders', label: 'Founders' },
  { id: 'personal-ip', label: 'Personal IP' },
  { id: 'manufacturing', label: 'Manufacturing / Factories' },
  { id: 'professional', label: 'Professional Services' },
  { id: 'retail', label: 'Retail Brands' },
] as const

export const differentiators = [
  {
    title: 'STRATEGY FIRST',
    subtitle: 'Strategy before shooting',
    copy: 'Beautiful content without positioning is still waste. We first answer who you are, who it is for, and why anyone should stop scrolling.',
  },
  {
    title: 'IN-HOUSE TEAM',
    subtitle: 'Directing, filming, editing and operations in-house',
    copy: 'Strategy and execution stay together. The same team follows a piece from idea to publish, so the content and the account speak the same language.',
  },
  {
    title: '5 YEARS IN SINGAPORE',
    subtitle: 'Five years in the local market',
    copy: 'We understand how local audiences watch content, and how a brand earns trust and memory in Singapore.',
  },
  {
    title: '300+ BUSINESSES SERVED',
    subtitle: '300+ brands and businesses served',
    copy: 'From one-person companies to chain brands, we use the same discipline — not the same template.',
  },
  {
    title: 'ONLINE + OFFLINE',
    subtitle: 'Short video + social operations + signage',
    copy: 'A brand should not only live on a phone. Online content and offline visibility should tell the same story.',
  },
]
