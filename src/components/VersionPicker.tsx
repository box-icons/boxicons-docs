"use client"

import Link from 'next/link'
import { useState, type ReactNode } from 'react'

const FRAMEWORKS = [
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue' },
  { id: 'svelte', label: 'Svelte' },
  { id: 'js', label: 'JavaScript' },
  { id: 'font', label: 'Icon font' },
] as const
const MANAGERS = { npm: 'npm install', pnpm: 'pnpm add', yarn: 'yarn add', bun: 'bun add' } as const
const FONT = {
  '4': 'https://cdn.boxicons.com/fonts4/4.0.0/basic/regular/400/boxicons.css',
  '3': 'https://cdn.boxicons.com/3.0.8/fonts/basic/boxicons.min.css',
} as const

const NPMRC = '@boxicons-pro:registry=https://npm.boxicons.com/\n//npm.boxicons.com/:_authToken=${BOXICONS_API_KEY}'

const YARNRC = 'npmScopes:\n  boxicons-pro:\n    npmRegistryServer: "https://npm.boxicons.com"\n    npmAuthToken: "${BOXICONS_API_KEY}"\n    npmAlwaysAuth: true'

function CopyLine({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {}
  }
  return (
    <div className="flex items-center gap-2 rounded-xl bg-black/5 p-3 dark:bg-white/5">
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-pre text-sm">{code}</code>
      <button type="button" onClick={copy} className="shrink-0 cursor-pointer rounded-full bg-black px-3 py-1 text-sm text-white dark:bg-white dark:text-black">
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  )
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-black/15 text-xs dark:border-white/20">{n}</span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="font-semibold">{title}</span>
        {children}
      </div>
    </div>
  )
}

function Choice({ label, value, options, onChange }: { label: string; value: string; options: { id: string; label: string }[]; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-32 text-sm opacity-60">{label}</span>
      <div role="group" aria-label={label} className="flex flex-wrap gap-1">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
            className={`cursor-pointer rounded-full border px-3 py-1 text-sm transition-colors ${
              value === o.id ? 'border-transparent bg-black text-white dark:bg-white dark:text-black' : 'border-black/10 hover:border-black/40 dark:border-white/15 dark:hover:border-white/50'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

/** Version, framework, plan and package manager in; the exact install command out. */
export function VersionPicker({ defaultVersion = '4' }: { defaultVersion?: '3' | '4' }) {
  const [version, setVersion] = useState<string>(defaultVersion)
  const [framework, setFramework] = useState('react')
  const [plan, setPlan] = useState('free')
  const [manager, setManager] = useState<string>('npm')
  const font = framework === 'font'
  const scope = plan === 'pro' ? '@boxicons-pro' : '@boxicons'
  const code = font
    ? `<link href="${FONT[version as '3' | '4']}" rel="stylesheet">`
    : `${MANAGERS[manager as keyof typeof MANAGERS]} ${scope}/${framework}@${version}`
  const docs = framework === 'js' ? 'javascript' : framework
  const link = 'underline underline-offset-2'
  return (
    <div className="my-6 flex flex-col gap-3 rounded-2xl border border-black/10 p-4 dark:border-white/15">
      <Choice label="Version" value={version} onChange={setVersion} options={[{ id: '4', label: 'v4' }, { id: '3', label: 'v3' }]} />
      <Choice label="Framework" value={framework} onChange={setFramework} options={[...FRAMEWORKS]} />
      <Choice label="Plan" value={plan} onChange={setPlan} options={[{ id: 'free', label: 'Free' }, { id: 'pro', label: 'Pro' }]} />
      {!font && <Choice label="Package manager" value={manager} onChange={setManager} options={Object.keys(MANAGERS).map((id) => ({ id, label: id }))} />}
      {font && plan === 'pro' ? (
        <div className="mt-2 flex flex-col gap-5 border-t border-black/10 pt-5 text-sm dark:border-white/15">
          <p className="opacity-70">
            Pro fonts aren&apos;t on the CDN. Make a font of just the icons you use from a Box, your icon collection, and host it with your site.
          </p>
          <Step n={1} title="Collect your icons in a Box">
            <span className="opacity-70">
              In the <a href="https://boxicons.com/icons" className={link}>library</a>
              {version === '3' ? ', switch the Version filter to v3, then pick' : ', pick'} a pack, style and weight and add icons to your Box. You can mix packs and styles, and add your own SVGs.
            </span>
          </Step>
          <Step n={2} title="Export the Box as a font">
            <span className="opacity-70">
              In the Box, open the arrow next to the download button and choose <strong>FONT</strong>, then download. You can keep the Box&apos;s colours as defaults and add the animation and transform classes. Stroke icons can&apos;t go in a font, so they&apos;re left out.
            </span>
          </Step>
          <Step n={3} title="Add it to your site">
            <span className="opacity-70">
              Unzip it and copy the <code>.ttf</code> and <code>.css</code> into one folder of your project. Both are named after your Box. Then link the CSS:
            </span>
            <CopyLine code={'<link href="/fonts/my-box.css" rel="stylesheet">'} />
          </Step>
          <Step n={4} title="Use the icons">
            <span className="opacity-70">
              Open <code>demo.html</code> from the zip to see every icon with its exact class names. More in the{' '}
              <Link href="/font/usage#pro-fonts" className={link}>font guide</Link>.
            </span>
          </Step>
        </div>
      ) : font || plan === 'free' ? (
        <CopyLine code={code} />
      ) : (
        <div className="mt-2 flex flex-col gap-5 border-t border-black/10 pt-5 text-sm dark:border-white/15">
          <Step n={1} title="Get your API key">
            <span className="opacity-70">
              Pro packages are on Boxicons&apos; own npm registry, which checks that your Pro or Team plan is active. Copy your key from your{' '}
              <a href="https://boxicons.com/account/settings" className={link}>account settings</a>. On a Team plan, each member uses their own key.
            </span>
          </Step>
          <Step n={2} title="Put the key in your environment">
            <span className="opacity-70">Do this in your terminal, and add the same variable to your CI or hosting. The key starts with <code>bx_</code>.</span>
            <CopyLine code="export BOXICONS_API_KEY=bx_your_key" />
          </Step>
          <Step n={3} title={`Point ${manager} at the registry`}>
            <span className="opacity-70">
              Create a file named <code>.npmrc</code> next to your <code>package.json</code> with these two lines. The first sends only <code>@boxicons-pro</code> packages to our registry; the second reads your key from the environment, so the file is safe to commit.
            </span>
            <CopyLine code={NPMRC} />
            {manager === 'yarn' && (
              <>
                <span className="opacity-70">Yarn 2 and later don&apos;t read <code>.npmrc</code>. Put this in <code>.yarnrc.yml</code> instead:</span>
                <CopyLine code={YARNRC} />
              </>
            )}
          </Step>
          <Step n={4} title="Install">
            <CopyLine code={code} />
            <span className="opacity-70">
              A 401 error means the key is missing, wrong, or its plan isn&apos;t active. More in the{' '}
              <Link href={`${version === '3' ? '/v3' : ''}/${docs}/pro/install`} className={link}>
                {FRAMEWORKS.find((f) => f.id === framework)?.label} Pro guide
              </Link>
              .
            </span>
          </Step>
        </div>
      )}
    </div>
  )
}
