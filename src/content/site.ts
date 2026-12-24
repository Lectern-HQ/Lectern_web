import release from 'virtual:release'
import { APP_LANGUAGE_NAMES, APP_PLANS, appPlan } from './appFiles'

/**
 * Every fact the site repeats across pages. Bracketed values are placeholders
 * to fill in before launch; change them here and every page follows.
 */

export const SITE = {
  name: 'Lectern',
  domain: 'lecternstudy.com',
  owner: 'Luca Martinet',
  contactEmail: 'hello@lecternstudy.com',
  /** For purchases and licence keys, as the app gives it */
  supportEmail: APP_PLANS.support,
  country: 'France',
} as const

export const PUBLISHER = {
  name: 'Luca Martinet',
  tradingName: 'Luca Martinet EI',
  legalForm: 'entrepreneur individuel (sole trader) registered in France',
  siren: '131 955 395',
  siret: '131 955 395 00010',
  address: '377 rue du Riondel, 01210 Ornex, France',
} as const

/**
 * The one switch for downloads. While false, the header's button says "Coming soon" and no link to the DMG or the
 * Windows installer is on the page. Set it to true when the app is ready for everyone.
 */
export const DOWNLOADS_OPEN = true

/** A download's link while `downloadsOpen`, otherwise null so the page carries no link */
export function downloadUrlFor(downloadsOpen: boolean, url: string | null = release.dmgUrl): string | null {
  return downloadsOpen ? url : null
}

/** Size of the Mac DMG in MB, shown on its requirement line; set it at each release, null leaves it out */
export const MAC_DOWNLOAD_MB: number | null = null

/** Size of the Windows installer in MB, shown on its requirement line; set it at each release, null leaves it out */
export const WINDOWS_DOWNLOAD_MB: number | null = null

/** The DMG's SHA-256 while `downloadsOpen`, otherwise null so the page shows no hash for a file it does not offer */
export function downloadSha256For(downloadsOpen: boolean, dmgSha256: string = release.dmgSha256): string | null {
  return downloadsOpen ? dmgSha256 : null
}

/** Version, date and download come from the published update feed, so each release updates the site. */
export const RELEASE = {
  version: release.version,
  publishedAt: release.publishedAt,
  /** The Mac DMG */
  downloadUrl: downloadUrlFor(DOWNLOADS_OPEN),
  /** So a download of the DMG can be checked against the release */
  downloadSha256: downloadSha256For(DOWNLOADS_OPEN),
  /** The feed's Windows installer, null while the published release has none */
  windowsUrl: downloadUrlFor(DOWNLOADS_OPEN, release.windowsUrl),
  minMacOS: '13 Ventura',
  windows: '64-bit Windows 10 or 11',
} as const

export const SPEECH_MODEL = {
  name: 'Whisper large-v3-turbo',
  size: '1.6 GB',
  /** What the app asks for before the download: the model and a margin of 256 MB */
  freeSpace: '1.9 GB',
} as const

/** The languages the app transcribes, from the app's own list */
export const LANGUAGES = APP_LANGUAGE_NAMES

/** Prices and the licence limits come from the app's plans, so the site and the app say the same */
export const PRICING = {
  currency: APP_PLANS.currency,
  freeLectures: APP_PLANS.licence.freeLectures,
  monthly: appPlan('monthly').amount,
  semester: appPlan('semester').amount,
  yearly: appPlan('yearly').amount,
  /** Computers (Mac or Windows) one licence covers */
  macsPerLicence: APP_PLANS.licence.macsPerKey,
  /** Computers one licence may free on the Your computers page in a year; the licence service applies it */
  remoteFreesPerYear: APP_PLANS.licence.freesPerYear,
} as const

/** What the prices include, as the app says it */
export const VAT_NOTE = APP_PLANS.vatNote

export type PlanId = 'monthly' | 'semester' | 'yearly'

/**
 * The one switch for selling. While false, every plan shows "Coming soon" and no payment link is
 * on the page. Set it to true once the app release that takes licence keys is out.
 */
export const SALES_OPEN = true

/**
 * Stripe payment links; each sends the buyer back to the thank-you page with the session id. They
 * stay null while sales are closed, so the live site carries no link at all. Fill them in the same
 * commit that sets SALES_OPEN to true.
 */
export const CHECKOUT_LINKS: Record<PlanId, string | null> = {
  monthly: 'https://buy.stripe.com/fZueVd3j7a2b4Pn48TfMA05',
  semester: 'https://buy.stripe.com/cNicN51aZ0rB1DbeNxfMA06',
  yearly: 'https://buy.stripe.com/8x2fZh5rf4HRchP5cXfMA07',
}

/** Stripe's customer portal: buyers sign in with their email to change card or cancel; the app opens the same page */
export const CUSTOMER_PORTAL_URL = APP_PLANS.manage

/** The Worker that turns a paid checkout into a licence key */
export const LICENCE_SERVICE_URL = 'https://licence.lecternstudy.com'

export const LICENCE = {
  /** Days a key keeps working after the period paid for, while the app renews it; from the app's plans, so the site, the app and the licence service say the same */
  renewalGraceDays: APP_PLANS.licence.graceDays,
} as const

export const PROVIDERS = {
  hosting: 'GitHub Pages',
  payment: 'Stripe',
  licences: 'Cloudflare',
  modelHost: 'Hugging Face',
  updateHost: SITE.domain,
  email: 'Google',
} as const

/** The company Stripe contracts with sellers in Europe */
export const PAYMENT_DETAILS = {
  company: 'Stripe Payments Europe, Limited',
  country: 'Ireland',
} as const

/** Where plans are sold; other countries would bring their own VAT rules from the first sale */
export const SALES_REGIONS = ['France', 'the rest of the European Union', 'Switzerland'] as const

export const HOST_DETAILS = {
  company: 'GitHub, Inc.',
  address: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States',
  website: 'github.com',
} as const

/** French accounting law keeps sales records for 10 years (Code de commerce, article L123-22) */
export const PURCHASE_RECORD_YEARS = 10

/** How long emails to us are kept; the owner's choice */
export const EMAIL_RETENTION = '3 years after the last reply'

/** The consumer mediator the publisher joined (code de la consommation L612-1, L616-1), as CM2C asks it be shown */
export const MEDIATOR = {
  name: 'CM2C (Centre de la Médiation de la Consommation de Conciliateurs de Justice)',
  address: '49 rue de Ponthieu, 75008 Paris, France',
  phone: '+33 1 89 47 00 14',
  website: 'https://www.cm2c.net/declarer-un-litige.php',
  email: 'litiges@cm2c.net',
} as const

export const LEGAL_UPDATED = '22 December 2026'

const META_SEPARATOR = ' · '

/** Joins short facts into one line: "English · 13 Oct 2026 · 1h 45min" */
function joinMeta(parts: readonly string[]): string {
  return parts.join(META_SEPARATOR)
}

/** A download's line under its button: "macOS 13 Ventura or later · 60 MB", without the size while it is null */
export function requirementLine(requirement: string, sizeMb: number | null): string {
  return joinMeta(sizeMb === null ? [requirement] : [requirement, `${sizeMb} MB`])
}

export const MAC_REQUIREMENT = requirementLine(`macOS ${RELEASE.minMacOS} or later`, MAC_DOWNLOAD_MB)
export const WINDOWS_REQUIREMENT = requirementLine(RELEASE.windows, WINDOWS_DOWNLOAD_MB)

export function freeTrialNote(): string {
  return `Free for your first ${PRICING.freeLectures} lectures.`
}

function priceFormat(amount: number): Intl.NumberFormat {
  const fractionDigits = Number.isInteger(amount) ? 0 : 2
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: PRICING.currency,
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })
}

/** 15 → "€15", 100 / 12 → "€8.33" */
export function formatPrice(amount: number): string {
  return priceFormat(amount).format(amount)
}

/** 15 → { symbol: "€", value: "15" }, for prices set with a small currency sign */
export function priceParts(amount: number): { symbol: string; value: string } {
  const parts = priceFormat(amount).formatToParts(amount)
  return {
    symbol: parts.find(({ type }) => type === 'currency')?.value ?? '',
    value: parts
      .filter(({ type }) => type !== 'currency')
      .map(({ value }) => value)
      .join(''),
  }
}

const MS_PER_SECOND = 1000

/** "2026-10-22", a full ISO timestamp or a Date → "22 Oct 2026", or "22 October 2026" with `month` long */
export function formatDate(date: string | Date, month: 'short' | 'long' = 'short'): string {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month, year: 'numeric', timeZone: 'UTC' }).format(new Date(date))
}

/** 1793966400, in Unix seconds as the licence service sends it → "6 November 2026" */
export function formatUnixDate(seconds: number): string {
  return formatDate(new Date(seconds * MS_PER_SECOND), 'long')
}

export function formatList(items: readonly string[]): string {
  return new Intl.ListFormat('en-GB', { type: 'conjunction' }).format(items)
}
