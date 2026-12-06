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

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={allo.variable} suppressHydrationWarning>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="stylesheet" href={'https://cdn.boxicons.com/animations.min.css'} />
        <link rel="stylesheet" href={'https://cdn.boxicons.com/transformations.min.css'} />
        
          <link rel="stylesheet" href="/fonts/boxicons-docs.min.css" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600&display=swap" rel="stylesheet" />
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