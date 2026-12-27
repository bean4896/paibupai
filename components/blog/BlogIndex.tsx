import Image from 'next/image'
import Link from 'next/link'
import Reveal, { Container } from '@/components/sections/Reveal'
import ServicesCta from '@/components/services/ServicesCta'
import BlogCard from './BlogCard'
import { formatBlogDate, getBlogPosts } from '@/data/blog'

export default function BlogIndex() {
  const posts = getBlogPosts()
  const featured = posts[0]
  const rest = posts.slice(1)

  return (
    <>
      <section className="bg-cream pt-12 pb-10 md:pt-16 md:pb-16">
        <Container>
          <Reveal>
            <p className="text-[11px] tracking-[0.22em] text-accent uppercase">Blog</p>
            <h1 className="font-cabinet-grotesk mt-4 max-w-4xl text-4xl font-extrabold tracking-tight text-ink md:text-6xl">
              SHORT-FORM VIDEO,
              <br />
              BRANDING, GROWTH.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              Practical guides for Singapore businesses on short-form video, founder-led branding and social media
              marketing.
            </p>
          </Reveal>
        </Container>
      </section>

      {featured ? (
        <section className="bg-cream pb-16 md:pb-24">
          <Container>
            <Reveal>
              <Link href={`/blog/${featured.slug}`} className="group grid items-stretch gap-8 lg:grid-cols-12">
                <div className="relative aspect-[16/10] overflow-hidden bg-warm lg:col-span-7">
                  <Image
                    src={featured.cover.src}
                    alt={featured.cover.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-center lg:col-span-5">
                  <p className="text-[11px] tracking-[0.18em] text-accent uppercase">
                    {featured.category}
                    <span className="mx-2 text-white/20">/</span>
                    <span className="text-muted">{formatBlogDate(featured.date)}</span>
                  </p>
                  <h2 className="font-cabinet-grotesk mt-3 text-3xl font-extrabold tracking-tight text-ink transition group-hover:text-accent md:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted">{featured.excerpt}</p>
                  <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink">
                    Read article
                    <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
                      →
                    </span>
                  </p>
                </div>
              </Link>
            </Reveal>

            {rest.length > 0 ? (
              <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3 md:gap-8">
                {rest.map((post, i) => (
                  <Reveal key={post.slug} delay={0.06 * (i + 1)}>
                    <BlogCard post={post} />
                  </Reveal>
                ))}
              </div>
            ) : null}
          </Container>
        </section>
      ) : null}

      <ServicesCta />
    </>
  )
}
