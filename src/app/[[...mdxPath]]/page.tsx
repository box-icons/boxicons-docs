import React from 'react'
import { generateStaticParamsFor, importPage } from 'nextra/pages'
import { useMDXComponents as getMDXComponents } from '../../mdx-components.jsx'

const SITE = 'https://docs.boxicons.com'

export const generateStaticParams = generateStaticParamsFor('mdxPath')

/** The page's address, and its Markdown twin from scripts/build-agent-files.mjs (/cli -> /cli.md, / -> /index.md). */
function addresses(mdxPath) {
  const path = mdxPath?.length ? `/${mdxPath.join('/')}` : '/'
  return { url: `${SITE}${path}`, markdown: `${SITE}${path === '/' ? '/index' : path}.md` }
}

export async function generateMetadata(props) {
  const params = await props.params
  const { metadata } = await importPage(params.mdxPath)
  const { url, markdown } = addresses(params.mdxPath)
  return {
    ...metadata,
    alternates: { ...metadata?.alternates, canonical: url, types: { 'text/markdown': markdown } },
  }
}

const Wrapper = getMDXComponents({}).wrapper

export default async function Page(props) {
  const params = await props.params
  const result = await importPage(params.mdxPath)
  const { default: MDXContent, toc, metadata } = result
  const { url, markdown } = addresses(params.mdxPath)
  const title = typeof metadata?.title === 'string' ? metadata.title : undefined
  const article = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: title,
    description: metadata?.description,
    url,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: 'Boxicons Docs', url: SITE },
    publisher: { '@type': 'Organization', name: 'Boxicons', url: 'https://boxicons.com' },
    about: { '@type': 'SoftwareApplication', name: 'Boxicons', applicationCategory: 'DesignApplication', url: 'https://boxicons.com' },
    encoding: { '@type': 'MediaObject', encodingFormat: 'text/markdown', contentUrl: markdown },
  }
  return (
    <Wrapper toc={toc} metadata={metadata}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }} />
      {/* What DocSearch filters on. */}
      <span hidden data-pagefind-filter={`version:${params.mdxPath?.[0] === 'v3' ? 'v3' : 'v4'}`} />
      <MDXContent {...props} params={params} />
    </Wrapper>
  )
}
