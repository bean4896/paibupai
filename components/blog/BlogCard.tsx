import Link from 'next/link'
import type { BlogPost } from '@/data/blog'
import { formatBlogDate } from '@/data/blog'

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="h-full">
      <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col">
        <span className="flex grow flex-col">
          <span className="text-[11px] tracking-[0.18em] text-accent uppercase">
            {post.category}
            <span className="mx-2 text-white/20">/</span>
            <span className="text-muted">{formatBlogDate(post.date)}</span>
          </span>
          <h3 className="font-cabinet-grotesk mt-2 text-xl font-extrabold tracking-tight text-ink transition group-hover:text-accent md:text-2xl">
            {post.title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>
          <p className="mt-auto pt-4 text-xs tracking-wide text-muted">{post.readTime} read</p>
        </span>
      </Link>
    </article>
  )
}
