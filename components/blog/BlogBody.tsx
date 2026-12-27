import Image from 'next/image'
import type { BlogBlock } from '@/data/blog'

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="my-8 overflow-x-auto border border-white/10">
      <table className="w-full min-w-[28rem] text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 bg-white/[0.04]">
            {headers.map((header) => (
              <th
                key={header}
                className="px-4 py-3 font-cabinet-grotesk text-[11px] font-bold tracking-[0.14em] text-ink uppercase"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-white/8 last:border-0">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-4 py-3.5 leading-relaxed text-muted ${j === 0 ? 'font-medium text-ink' : ''}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function BlogBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="mt-12">
      {blocks.map((block, i) => {
        if (block.type === 'p') {
          return (
            <p key={i} className="mb-5 text-base leading-[1.8] text-muted md:text-[17px]">
              {block.text}
            </p>
          )
        }
        if (block.type === 'h2') {
          return (
            <h2
              key={i}
              className="font-cabinet-grotesk mt-14 mb-5 text-2xl font-extrabold tracking-tight text-ink md:text-3xl"
            >
              {block.text}
            </h2>
          )
        }
        if (block.type === 'h3') {
          return (
            <h3
              key={i}
              className="font-cabinet-grotesk mt-10 mb-3 text-lg font-bold tracking-tight text-ink md:text-xl"
            >
              {block.text}
            </h3>
          )
        }
        if (block.type === 'ul') {
          return (
            <ul key={i} className="mb-6 space-y-2.5 pl-0">
              {block.items.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )
        }
        if (block.type === 'quote') {
          return (
            <blockquote
              key={i}
              className="font-cabinet-grotesk my-10 border-l-2 border-accent pl-5 text-xl font-bold tracking-tight text-ink md:text-2xl"
            >
              {block.text}
            </blockquote>
          )
        }
        if (block.type === 'image') {
          const contain = block.fit === 'contain'
          return (
            <figure key={i} className="my-10">
              <div className={`relative overflow-hidden bg-warm ${contain ? 'aspect-[2/1] p-4 md:p-8' : 'aspect-[16/9]'}`}>
                <Image
                  src={block.src}
                  alt={block.alt}
                  fill
                  sizes="(min-width: 768px) 720px, 100vw"
                  className={contain ? 'object-contain' : 'object-cover'}
                />
              </div>
              {block.caption ? (
                <figcaption className="mt-3 text-xs leading-relaxed text-muted/80">{block.caption}</figcaption>
              ) : null}
            </figure>
          )
        }
        return <Table key={i} headers={block.headers} rows={block.rows} />
      })}
    </div>
  )
}
