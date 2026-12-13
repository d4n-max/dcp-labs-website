import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import careTailScreenshot from '../assets/products/caretail-feature.webp'
import coinRelicScreenshot from '../assets/products/coinrelic-scan.webp'
import kinBriefScreenshot from '../assets/products/kinbrief-dashboard.png'
import learnLiftScreenshot from '../assets/products/learnlift-home.webp'
import roleForgeScreenshot from '../assets/products/roleforge-analyze-any-job-post.webp'
import serviceSphereScreenshot from '../assets/products/servicesphere-mobile-office.webp'
import { appBySlug } from '../data/apps'
import type { StudioApp } from '../data/apps'
import { blogPosts } from '../data/blogPosts'
import { usePageMetadata } from '../seo/usePageMetadata'

const SITE_URL = 'https://dcplabs.app'
const HOMEPAGE_TITLE = 'DCP Labs | Software Lab for Focused Digital Products'
const HOMEPAGE_DESCRIPTION =
  'DCP Labs builds focused digital products for practical everyday and professional use, including KinBrief, ServiceSphere, LearnLift AI, CareTail, CoinRelic, and RoleForge.'

type Shot = {
  slug: string
  src: string
  width: number
  height: number
  /** Landscape captures fill the card; portrait phone captures sit centred. */
  frame: 'wide' | 'phone'
}

const showcase: Shot[] = [
  { slug: 'kinbrief', src: kinBriefScreenshot, width: 1768, height: 879, frame: 'wide' },
  { slug: 'servicesphere-field-service-app', src: serviceSphereScreenshot, width: 1080, height: 1920, frame: 'phone' },
  { slug: 'roleforge', src: roleForgeScreenshot, width: 1280, height: 800, frame: 'wide' },
  { slug: 'learnlift-ai', src: learnLiftScreenshot, width: 1536, height: 2752, frame: 'phone' },
  { slug: 'caretail', src: careTailScreenshot, width: 1024, height: 500, frame: 'wide' },
  { slug: 'coinrelic', src: coinRelicScreenshot, width: 442, height: 592, frame: 'phone' },
]

const principles = [
  {
    title: 'Specific use case',
    body: 'Each product is built around a defined audience and a practical task.',
  },
  {
    title: 'Listed when live',
    body: 'The catalog highlights products visitors can actually open, install, and evaluate.',
  },
  {
    title: 'Clear before action',
    body: 'Product pages explain the app, the use case, and the next step before asking for a click.',
  },
]

function useHomepageMeta() {
  const canonicalUrl = `${SITE_URL}/`
  const products = showcase.map(shot => appBySlug[shot.slug])
  usePageMetadata({
    title: HOMEPAGE_TITLE,
    description: HOMEPAGE_DESCRIPTION,
    path: '/',
    image: `${SITE_URL}/og-dcp-labs.svg`,
    robots: 'index, follow',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'DCP Labs',
        url: canonicalUrl,
        description: HOMEPAGE_DESCRIPTION,
        sameAs: products.map(app => app.storeUrl),
      },
      { '@context': 'https://schema.org', '@type': 'WebSite', name: 'DCP Labs', url: canonicalUrl },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'DCP Labs products',
        itemListElement: products.map((app, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: app.name,
            url: `${SITE_URL}/${app.slug}`,
            applicationCategory: app.category,
            operatingSystem: app.platform,
            description: app.shortDescription,
          },
        })),
      },
    ],
  })
}

export default function StudioHome() {
  useHomepageMeta()
  const platforms = new Set(showcase.map(shot => appBySlug[shot.slug].platform.replace(/ app$/i, '')))
  const latestGuides = blogPosts.slice(0, 3)

  return (
    <div className="pb-24 pt-16">
      {/* Hero: statement left, supporting copy and actions right. */}
      <section className="site-container pb-16 pt-20 md:pb-24 md:pt-28" aria-labelledby="home-title">
        <p className="eyebrow">Independent product studio</p>
        <div className="mt-6 grid items-end gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <h1 id="home-title" className="display-xl text-white">
            Small studio.
            <br />
            Real products.
          </h1>
          <div>
            <p className="lede max-w-md">
              Focused software for care, work, learning, collecting, and family
              coordination. Every app here is live and one click from its
              official store.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/apps" className="button button-primary">
                Browse the apps
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/blog" className="button button-secondary">
                Read the guides
              </Link>
            </div>
          </div>
        </div>
        <dl className="mt-16 grid grid-cols-3 border-y border-[#1E2026] text-sm">
          {[
            [String(showcase.length), 'Live products'],
            [String(platforms.size), 'Platforms'],
            [String(blogPosts.length), 'Published guides'],
          ].map(([value, label]) => (
            <div key={label} className="border-r border-[#1E2026] py-5 pl-0 pr-4 last:border-r-0 sm:px-6 sm:first:pl-0">
              <dt className="card-label">{label}</dt>
              <dd className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Products */}
      <section className="site-container" aria-labelledby="home-products">
        <h2 id="home-products" className="eyebrow eyebrow-rule">Live products</h2>
        <div className="mt-6 grid gap-3.5 md:grid-cols-2">
          {showcase.map(shot => (
            <ProductCard key={shot.slug} app={appBySlug[shot.slug]} shot={shot} />
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="site-container mt-24" aria-labelledby="home-principles">
        <h2 id="home-principles" className="eyebrow eyebrow-rule">How the studio works</h2>
        <div className="mt-6 grid gap-3.5 md:grid-cols-3">
          {principles.map((principle, index) => (
            <div key={principle.title} className="studio-card p-6">
              <span className="card-label">0{index + 1}</span>
              <h3 className="mt-10 text-lg font-semibold tracking-[-0.015em] text-white">{principle.title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-brand-subtle">{principle.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Guides */}
      <section className="site-container mt-24" aria-labelledby="home-guides">
        <div className="eyebrow-rule">
          <h2 id="home-guides" className="eyebrow">Latest guides</h2>
          <Link to="/blog" className="eyebrow order-last inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-white">
            All guides <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-6 grid gap-3.5 md:grid-cols-3">
          {latestGuides.map(post => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="studio-card p-6">
              <span className="card-label">{post.category}</span>
              <h3 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.015em] text-white">{post.title}</h3>
              <p className="mt-2 line-clamp-3 text-[15px] leading-6 text-brand-subtle">{post.description}</p>
              <span className="mt-auto pt-6 text-sm text-brand-subtle">{post.readingTime}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Closing call to action */}
      <section className="site-container mt-24">
        <div className="studio-card flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="heading-section text-white">Have a question about an app?</h2>
            <p className="lede mt-3">Support, feedback, and partnership requests all land in one inbox.</p>
          </div>
          <Link to="/contact" className="button button-primary shrink-0">
            Contact DCP Labs
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}

function ProductCard({ app, shot }: { app: StudioApp; shot: Shot }) {
  const tint = { '--tint': app.accent } as CSSProperties
  return (
    <Link to={`/${app.slug}`} className="studio-card group">
      <div
        className="studio-card-media h-64 bg-[radial-gradient(120%_90%_at_50%_0%,color-mix(in_srgb,var(--tint)_22%,transparent),transparent_70%)] sm:h-72"
        style={tint}
      >
        {shot.frame === 'wide' ? (
          <img
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute left-7 right-7 top-8 w-[calc(100%-3.5rem)] rounded-t-[10px] border border-b-0 border-white/10 object-cover object-top"
          />
        ) : (
          <img
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute left-1/2 top-8 w-[44%] max-w-[200px] -translate-x-1/2 rounded-t-[18px] border border-b-0 border-white/10 object-cover object-top"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="card-label">{app.platform}</span>
          <ArrowUpRight size={18} aria-hidden="true" className="text-brand-subtle transition-colors group-hover:text-white" />
        </div>
        <div className="mt-3 flex items-center gap-3">
          {app.iconImage ? (
            <img src={app.iconImage} alt="" width={28} height={28} className="h-7 w-7 rounded-md" />
          ) : null}
          <h3 className="text-xl font-semibold tracking-[-0.015em] text-white">{app.name}</h3>
        </div>
        <p className="mt-2 text-[15px] leading-6 text-brand-subtle">{app.shortDescription}</p>
      </div>
    </Link>
  )
}
