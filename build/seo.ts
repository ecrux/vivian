/**
 * SEO and GEO at build time. The landing is a React app, and most crawlers that feed AI answers (GPTBot, ClaudeBot,
 * PerplexityBot) and every link preview (WhatsApp, Facebook, X) read the raw HTML without running JavaScript. This
 * plugin writes the campaign's real content into index.html, where React replaces it on load, and adds:
 *   - title, description, canonical URL, Open Graph and X cards, geo tags
 *   - JSON-LD structured data: WebSite, WebPage, Person (the candidate) and FAQPage
 *   - robots.txt, sitemap.xml and llms.txt (a plain summary for language models)
 * Everything comes from src/data/campaign.ts. Absolute URLs need VITE_SITE_URL (e.g. https://vivianbaquero.co).
 */
import type { Plugin } from 'vite'

import { CANDIDATE, COMMITMENTS, FAQ, PROPOSALS, SEO, SOCIALS, THEME } from '../src/data/campaign.ts'

const OG_SIZE = { width: 1200, height: 630 }

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Profile links only: a bare network home page (a placeholder) says nothing about the candidate */
const profiles = () =>
  SOCIALS.map(social => social.href).filter(href => {
    try {
      const url = new URL(href)
      return url.pathname.replace(/\/+$/, '').length > 0
    } catch {
      return false
    }
  })

function structuredData(site: string) {
  const at = (path: string) => (site ? `${site}${path}` : path)
  const fullName = `${CANDIDATE.first} ${CANDIDATE.last}`
  const city = {
    '@type': 'City',
    name: CANDIDATE.city,
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: CANDIDATE.region,
      containedInPlace: { '@type': 'Country', name: 'Colombia' }
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': at('/#website'),
        url: at('/'),
        name: SEO.shareTitle,
        inLanguage: 'es-CO',
        publisher: { '@id': at('/#vivian') }
      },
      {
        '@type': 'WebPage',
        '@id': at('/#webpage'),
        url: at('/'),
        name: SEO.title,
        description: SEO.description,
        inLanguage: 'es-CO',
        isPartOf: { '@id': at('/#website') },
        about: { '@id': at('/#vivian') },
        primaryImageOfPage: { '@type': 'ImageObject', url: at(SEO.image), ...OG_SIZE },
        dateModified: new Date().toISOString().slice(0, 10)
      },
      {
        '@type': 'Person',
        '@id': at('/#vivian'),
        name: fullName,
        givenName: CANDIDATE.first,
        familyName: CANDIDATE.last,
        jobTitle: `Aspirante al ${CANDIDATE.office} de ${CANDIDATE.city}`,
        description: SEO.description,
        image: at('/img/vivian-retrato.webp'),
        url: at('/'),
        homeLocation: city,
        workLocation: city,
        knowsAbout: PROPOSALS.map(proposal => proposal.title),
        ...(profiles().length ? { sameAs: profiles() } : {})
      },
      {
        '@type': 'FAQPage',
        '@id': at('/#preguntas'),
        inLanguage: 'es-CO',
        isPartOf: { '@id': at('/#webpage') },
        mainEntity: FAQ.map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      }
    ]
  }
}

function headTags(site: string) {
  const image = site ? `${site}${SEO.image}` : SEO.image
  const meta = (attr: 'name' | 'property', key: string, content: string) =>
    `<meta ${attr}="${key}" content="${escape(content)}" />`

  return [
    `<title>${escape(SEO.title)}</title>`,
    meta('name', 'description', SEO.description),
    meta('name', 'keywords', SEO.keywords.join(', ')),
    meta('name', 'author', `${CANDIDATE.first} ${CANDIDATE.last}`),
    meta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1'),
    meta('name', 'theme-color', THEME.page),
    meta('name', 'geo.region', 'CO-MET'),
    meta('name', 'geo.placename', `${CANDIDATE.city}, ${CANDIDATE.region}`),
    site ? `<link rel="canonical" href="${site}/" />` : '',
    meta('property', 'og:type', 'website'),
    meta('property', 'og:locale', 'es_CO'),
    meta('property', 'og:site_name', SEO.shareTitle),
    meta('property', 'og:title', SEO.shareTitle),
    meta('property', 'og:description', SEO.shareDescription),
    site ? meta('property', 'og:url', `${site}/`) : '',
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', String(OG_SIZE.width)),
    meta('property', 'og:image:height', String(OG_SIZE.height)),
    meta('property', 'og:image:alt', SEO.imageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', SEO.shareTitle),
    meta('name', 'twitter:description', SEO.shareDescription),
    meta('name', 'twitter:image', image),
    `<link rel="alternate" type="text/markdown" title="Resumen para modelos de lenguaje" href="/llms.txt" />`,
    // </ cannot appear inside the script element, so the JSON's slashes before a letter are escaped
    `<script type="application/ld+json">${JSON.stringify(structuredData(site)).replace(/<\//g, '<\\/')}</script>`
  ]
    .filter(Boolean)
    .join('\n    ')
}

/** The page's content as plain, semantic HTML: what crawlers read, and what shows if JavaScript never runs */
function staticContent() {
  const fullName = `${CANDIDATE.first} ${CANDIDATE.last}`
  const list = (items: readonly string[]) => `<ul>${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`

  return `<div class="seo-static">
      <header>
        <p>${escape(`${CANDIDATE.office} de ${CANDIDATE.city} · ${CANDIDATE.election}`)}</p>
        <h1>${escape(fullName)}</h1>
        <p>${escape(`Aspirante al ${CANDIDATE.office} de ${CANDIDATE.city}, ${CANDIDATE.region}.`)} Una ciudad que escucha, cuida y cumple.</p>
        <img src="/img/vivian-retrato.webp" alt="${escape(`${fullName}, aspirante al ${CANDIDATE.office} de ${CANDIDATE.city}`)}" width="854" height="1216" />
      </header>
      <main>
        <section id="quien-soy">
          <h2>Quién es ${escape(fullName)}</h2>
          <p>${escape(FAQ[0].a)}</p>
        </section>
        <section id="propuestas">
          <h2>Propuestas para ${escape(CANDIDATE.city)}</h2>
          ${PROPOSALS.map(
            proposal => `<article><h3>${escape(proposal.title)}</h3><p>${escape(proposal.text)}</p>${list(proposal.points)}</article>`
          ).join('\n          ')}
        </section>
        <section id="compromisos">
          <h2>Así voy a trabajar</h2>
          ${list(COMMITMENTS.map(step => `${step.when}: ${step.title}. ${step.text}`))}
        </section>
        <section id="preguntas">
          <h2>Preguntas frecuentes</h2>
          ${FAQ.map(item => `<h3>${escape(item.q)}</h3><p>${escape(item.a)}</p>`).join('\n          ')}
        </section>
        <section id="sumate">
          <h2>Súmate a la campaña</h2>
          <p>Déjanos tus datos y te contamos cómo ayudar desde tu barrio: voluntariado, testigo electoral, difusión en redes o una reunión en tu casa.</p>
        </section>
      </main>
    </div>`
}

function llmsTxt(site: string) {
  const fullName = `${CANDIDATE.first} ${CANDIDATE.last}`
  const link = (path: string) => (site ? `${site}${path}` : path)

  return `# ${fullName} · Aspirante al ${CANDIDATE.office} de ${CANDIDATE.city}

> ${SEO.description}

## Datos clave

- Nombre: ${fullName}
- Aspiración: ${CANDIDATE.office} de ${CANDIDATE.city} (${CANDIDATE.region}, Colombia)
- Elecciones: territoriales de Colombia, octubre de 2027
- Lema: Una ciudad que escucha, cuida y cumple
- Sitio oficial: ${link('/')}

## Propuestas

${PROPOSALS.map(p => `### ${p.title}\n\n${p.text}\n\n${p.points.map(point => `- ${point}`).join('\n')}`).join('\n\n')}

## Cómo va a trabajar

${COMMITMENTS.map(step => `- ${step.when} · ${step.title}: ${step.text}`).join('\n')}

## Preguntas frecuentes

${FAQ.map(item => `### ${item.q}\n\n${item.a}`).join('\n\n')}

## Enlaces

- [Propuestas](${link('/#propuestas')})
- [Compromisos](${link('/#compromisos')})
- [Preguntas frecuentes](${link('/#preguntas')})
- [Súmate a la campaña](${link('/#sumate')})
${profiles().map(href => `- ${href}`).join('\n')}
`.replace(/\n{3,}/g, '\n\n')
}

function robotsTxt(site: string) {
  // Search engines and AI assistants are all welcome: being cited in their answers is part of the strategy
  const aiCrawlers = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'Google-Extended',
    'PerplexityBot',
    'ClaudeBot',
    'Claude-SearchBot',
    'Applebot-Extended',
    'Bingbot'
  ]

  return [
    'User-agent: *',
    'Allow: /',
    '',
    ...aiCrawlers.flatMap(bot => [`User-agent: ${bot}`, 'Allow: /', '']),
    site ? `Sitemap: ${site}/sitemap.xml` : ''
  ].join('\n')
}

function sitemapXml(site: string) {
  const today = new Date().toISOString().slice(0, 10)

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${site}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <image:image><image:loc>${site}/img/vivian-retrato.webp</image:loc></image:image>
    <image:image><image:loc>${site}/img/vivian-hero.webp</image:loc></image:image>
    <image:image><image:loc>${site}${SEO.image}</image:loc></image:image>
  </url>
</urlset>
`
}

export function seo(siteUrl: string | undefined): Plugin {
  const site = (siteUrl ?? '').trim().replace(/\/+$/, '')

  return {
    name: 'campaign-seo',
    transformIndexHtml: {
      order: 'pre',
      handler: html => html.replace('<!--seo:head-->', headTags(site)).replace('<!--seo:content-->', staticContent())
    },
    configureServer(server) {
      // The same files in development, so they can be checked before deploying
      server.middlewares.use((req, res, next) => {
        const files: Record<string, [string, string]> = {
          '/robots.txt': ['text/plain', robotsTxt(site)],
          '/llms.txt': ['text/markdown', llmsTxt(site)],
          ...(site ? { '/sitemap.xml': ['application/xml', sitemapXml(site)] } : {})
        }
        const file = files[req.url?.split('?')[0] ?? '']
        if (!file) return next()
        res.setHeader('Content-Type', `${file[0]}; charset=utf-8`)
        res.end(file[1])
      })
    },
    generateBundle() {
      if (!site) {
        this.warn('VITE_SITE_URL is not set: no canonical URL or sitemap.xml, and share images use relative paths')
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt(site) })
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt(site) })
      if (site) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml(site) })
    }
  }
}
