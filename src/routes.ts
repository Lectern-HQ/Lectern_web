export const ROUTES = {
  home: '/',
  privacy: '/privacy',
  terms: '/terms',
  legal: '/legal',
  changelog: '/changelog',
  thanks: '/thanks',
  lostKey: '/lost-key',
  yourMacs: '/your-macs',
} as const

/** Element ids that links jump to */
export const SECTION_IDS = {
  main: 'main',
  top: 'top',
  how: 'how',
  pricing: 'pricing',
  yours: 'yours',
  faq: 'faq',
  download: 'download',
} as const

export function anchor(id: string): string {
  return `#${id}`
}

/** The home page's download block, where every download button of the other pages goes, so a visitor picks their system */
export const DOWNLOAD_PAGE = `${ROUTES.home}${anchor(SECTION_IDS.download)}`
