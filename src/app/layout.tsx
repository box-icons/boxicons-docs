import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import packageJson from '../../package.json'
import './globals.css'
import { BoxiconsLogo } from '../components/BoxiconsLogo'
import { DocSearch } from '../components/DocSearch'
import { V3Notice, VersionSwitch } from '../components/VersionSwitch'

/** Headings and bold text, as on boxicons.com (Allo, OFL: fonts/Allo-OFL.txt). */
const allo = localFont({ src: './fonts/Allo-Bold-Round0-Display.woff2', weight: '700', display: 'swap', variable: '--font-allo' })

export const metadata: Metadata = {
  metadataBase: new URL('https://docs.boxicons.com'),
  title: { default: 'Boxicons Docs', template: '%s | Boxicons Docs' },
  description: 'How to use Boxicons: React, Vue, Svelte and JavaScript packages, the icon font, the Figma and Framer plugins, and the MCP server.',
}

const navbar = (
  <Navbar
    logo={<BoxiconsLogo />}
    projectLink='https://github.com/box-icons/boxicons'
  >
    <VersionSwitch />
  </Navbar>
)
const footer = <Footer> <div className='flex w-full justify-between'><span>{new Date().getFullYear()} © Boxicons. All Rights Reserved</span> <span>Current version: v{packageJson.icon_version}</span></div></Footer>

/** Who publishes the docs and what they document. Each page adds its own TechArticle. */
const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://docs.boxicons.com/#website',
      name: 'Boxicons Docs',
      url: 'https://docs.boxicons.com',
      description: 'How to use Boxicons: React, Vue, Svelte and JavaScript packages, the icon font, the Figma and Framer plugins, the CLI and the MCP server.',
      publisher: { '@id': 'https://boxicons.com/#organization' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://boxicons.com/#organization',
      name: 'Boxicons',
      url: 'https://boxicons.com',
      logo: 'https://boxicons.com/favicon.png',
      sameAs: ['https://github.com/atisawd/boxicons', 'https://x.com/boxicons'],
    },
  ],
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={allo.variable} suppressHydrationWarning>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="stylesheet" href={'https://cdn.boxicons.com/animations.min.css'} />
        {/* v4's animation classes (bx-bouncing, bx-bursting); the file above has v3's names for the v3 pages. */}
        <link rel="stylesheet" href={'https://cdn.boxicons.com/fonts4/animations.min.css'} />
        <link rel="stylesheet" href={'https://cdn.boxicons.com/transformations.min.css'} />
        
          <link rel="stylesheet" href="/fonts/boxicons-docs.min.css" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600&display=swap" rel="stylesheet" />
        {/* For AI assistants: the page index and every page as Markdown (scripts/build-agent-files.mjs). */}
        <link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
      </Head>
      <body>
        <Layout
          feedback={{
            content: 'Question? Give us feedback →',
            labels: 'feedback',
          }}
          editLink={'Edit this page'}
          navbar={navbar}
          search={<DocSearch />}
          sidebar={{
            defaultMenuCollapseLevel:1,
            
          }}
        
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/atisawd/boxicons-docs/tree/main"
          footer={footer}
        >
          <V3Notice />
          {children}
        </Layout>
      </body>
    </html>
  )
}