import Image from 'next/image'
import Link from 'next/link'
import type { BlogPost } from '@/data/blog'
import { formatBlogDate } from '@/data/blog'

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="h-full">
      <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col">
        <span className="relative block aspect-[16/10] overflow-hidden bg-warm">
          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
          />
        </span>
        <span className="flex grow flex-col pt-5">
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
