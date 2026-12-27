import type { Metadata } from 'next'
import BlogIndex from '@/components/blog/BlogIndex'

export const metadata: Metadata = {
  title: 'Blog - Paibupai Media',
  description:
    'Practical guides for Singapore businesses on short-form video production, founder-led branding and social media marketing.',
  keywords: [
    'short-form video Singapore',
    'social media marketing agency Singapore',
    'founder personal branding',
    'video production cost Singapore',
  ],
  openGraph: {
    title: 'Blog - Paibupai Media',
    description:
      'Practical guides for Singapore businesses on short-form video production, founder-led branding and social media marketing.',
    type: 'website',
  },
}

export default function BlogPage() {
  return <BlogIndex />
}
