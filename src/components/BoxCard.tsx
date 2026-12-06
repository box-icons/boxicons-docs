import Link from 'next/link'
import type { ReactNode } from 'react'

/** A card that opens a page: icon tile, name and one line about it. */
export function BoxCard({ title, description, href, icon }: { title: string; description?: string; href: string; icon: ReactNode }) {
  return (
    <Link
      href={href}
      className="doc-card group flex flex-col rounded-3xl border border-black/10 p-5 no-underline transition-colors hover:border-black/25 hover:bg-black/[0.02] dark:border-white/10 dark:hover:border-white/25 dark:hover:bg-white/[0.04]"
    >
      <span className="flex size-11 items-center justify-center rounded-2xl border border-black/10 bg-black/[0.03] text-black dark:border-white/10 dark:bg-white/[0.05] dark:text-white [&>svg]:size-6">{icon}</span>
      <span className="doc-card__title mt-5 flex items-center gap-1.5 text-lg leading-tight text-black dark:text-white">
        {title}
        <span aria-hidden className="opacity-0 transition-[opacity,translate] group-hover:translate-x-0.5 group-hover:opacity-100">→</span>
      </span>
      {description && <span className="mt-1.5 text-[15px] leading-snug text-black/60 dark:text-white/60">{description}</span>}
    </Link>
  )
}

/** The grid the cards sit in. */
export function BoxCards({ children, cols = 3 }: { children: ReactNode; cols?: 2 | 3 }) {
  return <div className={`not-prose my-6 grid grid-cols-1 gap-3 sm:grid-cols-2 ${cols === 3 ? 'lg:grid-cols-3' : ''}`}>{children}</div>
}
