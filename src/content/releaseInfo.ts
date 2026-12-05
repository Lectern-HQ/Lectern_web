/** The released app version, read at build time from public/updates/latest.json. */
export interface ReleaseInfo {
  version: string
  /** ISO date and time the release was published */
  publishedAt: string
  /** The DMG on the GitHub release */
  dmgUrl: string
  /** The DMG's SHA-256, in lower-case hex */
  dmgSha256: string
  /** The Windows installer on the same release, or null while the feed has no Windows entry */
  windowsUrl: string | null
}
