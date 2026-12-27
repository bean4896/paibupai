import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/sections/Reveal'
import ServicesCta from '@/components/services/ServicesCta'
import BlogBody from './BlogBody'
import BlogCard from './BlogCard'
import { formatBlogDate, type BlogPost } from '@/data/blog'

export default function BlogArticle({
  post,
  related,
}: {
  post: BlogPost
  related: BlogPost[]
}) {
  const authorLine = post.authorRole ? `${post.author}, ${post.authorRole}` : post.author

  return (
    <>
      <article className="bg-cream pt-12 pb-16 md:pt-16 md:pb-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <p className="text-[11px] tracking-[0.18em] text-muted uppercase">
              <Link href="/blog" className="transition hover:text-accent">
                Blog
              </Link>
              <span className="mx-2 text-white/20">/</span>
              <span className="text-accent">{post.category}</span>
            </p>
            <h1 className="font-cabinet-grotesk mt-5 text-3xl font-extrabold tracking-tight text-ink md:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">{post.subtitle}</p>
            <p className="mt-6 text-sm text-muted">
              {authorLine}
              <span className="mx-2 text-white/20">·</span>
              {formatBlogDate(post.date)}
              <span className="mx-2 text-white/20">·</span>
              {post.readTime} read
            </p>
          </div>

          <figure className="mx-auto mt-10 max-w-5xl">
            <div className="relative aspect-[16/9] overflow-hidden bg-warm">
              <Image
                src={post.cover.src}
                alt={post.cover.alt}
                fill
                priority
                sizes="(min-width: 1024px) 960px, 100vw"
                className="object-cover"
              />
            </div>
            {post.cover.caption ? (
              <figcaption className="mt-3 text-xs leading-relaxed text-muted/80">{post.cover.caption}</figcaption>
            ) : null}
          </figure>

          <div className="mx-auto max-w-3xl">
            <BlogBody blocks={post.body} />
          </div>
        </Container>
      </article>

      {related.length > 0 ? (
        <section className="border-t border-white/10 bg-cream py-16 md:py-24">
          <Container>
            <p className="text-[11px] tracking-[0.22em] text-accent uppercase">More from the blog</p>
            <h2 className="font-cabinet-grotesk mt-3 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
              KEEP READING
            </h2>
            <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
              {related.map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <ServicesCta />
    </>
  )
}
