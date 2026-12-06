"use client"

import { Search } from 'nextra/components'
import { usePathname } from 'next/navigation'

const V4 = { filters: { version: 'v4' } }
const V3 = { filters: { version: 'v3' } }

/** Searches the version being read: v3 pages only find v3 pages, and the rest only v4. */
export function DocSearch() {
  const path = usePathname() || '/'
  const v3 = path === '/v3' || path.startsWith('/v3/')
  return <Search key={v3 ? 'v3' : 'v4'} searchOptions={v3 ? V3 : V4} placeholder={v3 ? 'Search the v3 docs…' : 'Search the docs…'} />
}
