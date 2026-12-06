"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/** Pages that exist in both versions (as v4 paths). Every other page switches to the other version's start page. */
const SHARED = new Set([
  "/core",
  "/font/animation",
  "/font/styling/border",
  "/font/styling/colors",
  "/font/styling/list",
  "/font/styling/padding",
  "/font/styling/pulled",
  "/font/styling/rotate",
  "/font/styling/sizing",
  "/font/usage",
  "/javascript",
  "/javascript/free/install",
  "/javascript/free/styling/colors",
  "/javascript/free/styling/padding",
  "/javascript/free/styling/rotate",
  "/javascript/free/styling/sizing",
  "/javascript/pro/individual",
  "/javascript/pro/install",
  "/javascript/pro/styling/colors",
  "/javascript/pro/styling/padding",
  "/javascript/pro/styling/rotate",
  "/javascript/pro/styling/sizing",
  "/react",
  "/react/free/install",
  "/react/free/styling/colors",
  "/react/free/styling/padding",
  "/react/free/styling/rotate",
  "/react/free/styling/sizing",
  "/react/pro/individual",
  "/react/pro/install",
  "/react/pro/styling/colors",
  "/react/pro/styling/padding",
  "/react/pro/styling/rotate",
  "/react/pro/styling/sizing",
  "/svelte",
  "/svelte/free/install",
  "/svelte/free/styling/colors",
  "/svelte/free/styling/padding",
  "/svelte/free/styling/rotate",
  "/svelte/free/styling/sizing",
  "/svelte/pro/individual",
  "/svelte/pro/install",
  "/svelte/pro/styling/colors",
  "/svelte/pro/styling/padding",
  "/svelte/pro/styling/rotate",
  "/svelte/pro/styling/sizing",
  "/vue",
  "/vue/free/install",
  "/vue/free/styling/colors",
  "/vue/free/styling/padding",
  "/vue/free/styling/rotate",
  "/vue/free/styling/sizing",
  "/vue/pro/individual",
  "/vue/pro/install",
  "/vue/pro/styling/colors",
  "/vue/pro/styling/padding",
  "/vue/pro/styling/rotate",
  "/vue/pro/styling/sizing"
])

/** The v4 / v3 switch in the navbar: goes to the same page in the other version. */
export function VersionSwitch() {
  const path = (usePathname() || '/').replace(/\/$/, '') || '/'
  const isV3 = path === '/v3' || path.startsWith('/v3/')
  const base = isV3 ? path.slice(3) : path
  const shared = SHARED.has(base)
  const v4 = shared ? base : '/introduction'
  const v3 = shared ? `/v3${base}` : '/v3'
  const item = (on: boolean) =>
    `rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors ${on ? 'bg-black text-white dark:bg-white dark:text-black' : 'opacity-60 hover:opacity-100'}`
  return (
    <nav aria-label="Boxicons version" className="flex shrink-0 items-center gap-0.5 rounded-full border border-black/10 p-0.5 dark:border-white/15">
      <Link href={v4} aria-current={!isV3 ? 'true' : undefined} className={item(!isV3)}>v4</Link>
      <Link href={v3} aria-current={isV3 ? 'true' : undefined} className={item(isV3)}>v3</Link>
    </nav>
  )
}

/** Shown above the content on v3 pages. */
export function V3Notice() {
  const path = usePathname() || '/'
  if (!path.startsWith('/v3')) return null
  return (
    <div data-v3-notice className="border-b border-black/10 bg-black/5 px-4 py-2 text-center text-sm dark:border-white/10 dark:bg-white/5">
      You&apos;re reading the v3 docs. <Link href="/upgrade" className="underline underline-offset-2">Upgrade to v4</Link>
    </div>
  )
}
