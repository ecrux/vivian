/**
 * Measurement for paid campaigns (Google Ads, Meta Ads) and organic traffic. Every tag is optional and loads only
 * when its id is set at build time (see .env.example):
 *   VITE_GTM_ID        Google Tag Manager container (GTM-XXXXXXX); manage GA4 and Ads tags inside it
 *   VITE_GA_ID         GA4 measurement id (G-XXXXXXXXXX), for use without Tag Manager
 *   VITE_ADS_ID        Google Ads tag (AW-XXXXXXXXX), with VITE_ADS_LEAD_LABEL as the lead conversion label
 *   VITE_META_PIXEL_ID Meta (Facebook/Instagram) pixel id
 * The UTM parameters and click ids (gclid, fbclid) of the visit are kept for the session and sent with the
 * sign-up form, so each volunteer can be traced back to the ad or post that brought them.
 */

type Params = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: ((...args: unknown[]) => void) & {
      queue?: unknown[]
      loaded?: boolean
      version?: string
      push?: unknown
      callMethod?: (...args: unknown[]) => void
    }
    _fbq?: unknown
  }
}

const env = import.meta.env
const GTM_ID = env.VITE_GTM_ID as string | undefined
const GA_ID = env.VITE_GA_ID as string | undefined
const ADS_ID = env.VITE_ADS_ID as string | undefined
const ADS_LEAD_LABEL = env.VITE_ADS_LEAD_LABEL as string | undefined
const PIXEL_ID = env.VITE_META_PIXEL_ID as string | undefined

const ATTRIBUTION_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'] as const
const STORAGE_KEY = 'vb-attribution'

function loadScript(src: string) {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

/** Keeps the first campaign parameters seen in this session, plus the landing page and referrer */
function captureAttribution() {
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return
    const query = new URLSearchParams(window.location.search)
    const found: Record<string, string> = {}
    for (const key of ATTRIBUTION_KEYS) {
      const value = query.get(key)
      if (value) found[key] = value.slice(0, 200)
    }
    found.landing = window.location.pathname + window.location.search
    if (document.referrer) found.referrer = document.referrer
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found))
  } catch {
    // Storage can be blocked (private mode); attribution is a nice-to-have
  }
}

export function getAttribution(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

let started = false

export function initAnalytics() {
  if (started || typeof window === 'undefined') return
  started = true
  captureAttribution()

  window.dataLayer = window.dataLayer || []

  if (GTM_ID) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`)
  }

  const gtagId = GA_ID || ADS_ID
  if (gtagId) {
    window.gtag = function gtag() {
      // gtag must push the arguments object itself
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments)
    }
    window.gtag('js', new Date())
    if (GA_ID) window.gtag('config', GA_ID)
    if (ADS_ID) window.gtag('config', ADS_ID)
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gtagId)}`)
  }

  if (PIXEL_ID) {
    // The official base code: calls queue up until fbevents.js loads and takes them over
    const fbq: NonNullable<Window['fbq']> = Object.assign(
      (...args: unknown[]) => {
        if (fbq.callMethod) fbq.callMethod(...args)
        else fbq.queue!.push(args)
      },
      { queue: [] as unknown[], loaded: true, version: '2.0' }
    )
    fbq.push = fbq
    window.fbq = fbq
    window._fbq = fbq
    loadScript('https://connect.facebook.net/en_US/fbevents.js')
    fbq('init', PIXEL_ID)
    fbq('track', 'PageView')
  }
}

/** One event to every configured tool: Tag Manager's dataLayer, GA4 and the Meta pixel */
export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...params })
  if (!GTM_ID) window.gtag?.('event', event, params)
}

/** A completed sign-up: the conversion the ads optimise for */
export function trackLead(params: Params = {}) {
  track('generate_lead', params)
  if (ADS_ID && ADS_LEAD_LABEL) window.gtag?.('event', 'conversion', { send_to: `${ADS_ID}/${ADS_LEAD_LABEL}` })
  window.fbq?.('track', 'Lead', params)
}

/** Clicks on calls to action and social links, measured site-wide from their data-track attribute */
export function trackClicks() {
  document.addEventListener(
    'click',
    event => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('a[href], [data-track]')
      if (!target) return
      const href = target.getAttribute('href') ?? ''
      const label = target.dataset.track ?? target.textContent?.trim().slice(0, 60) ?? ''

      if (/wa\.me|whatsapp/i.test(href)) {
        track('contact_whatsapp', { label })
        window.fbq?.('track', 'Contact')
      } else if (/instagram|facebook|tiktok|x\.com|youtube/i.test(href)) {
        track('social_click', { label, url: href })
      } else if (href === '#sumate') {
        track('cta_sumate', { label })
      }
    },
    { capture: true }
  )
}
