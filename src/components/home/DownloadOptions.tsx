import type { ReactNode } from 'react'
import { DOWNLOAD, HERO, UNSIGNED_WINDOWS } from '../../content/home'
import { MAC_REQUIREMENT, WINDOWS_REQUIREMENT } from '../../content/site'
import { DOWNLOADS_CLOSED_LABEL } from '../layout/SiteHeader'
import { ButtonLink } from '../ui/ButtonLink'

interface DownloadOptionsProps {
  /** Null while downloads are closed */
  macUrl: string | null
  macSha256: string | null
  /** Null while downloads are closed or the published release has no Windows installer */
  windowsUrl: string | null
}

/** One system's button with the lines under it */
function DownloadOption({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <div className="flex max-w-[34ch] min-w-0 flex-col items-start gap-2 text-sm text-muted">
      <ButtonLink href={href} className="mb-1 min-h-13 px-7 text-[17px]">
        {label}
      </ButtonLink>
      {children}
    </div>
  )
}

/** The downloads side by side, each with its requirements; one quiet label while downloads are closed */
export function DownloadOptions({ macUrl, macSha256, windowsUrl }: DownloadOptionsProps) {
  if (!macUrl) return <span className="text-sm text-muted">{DOWNLOADS_CLOSED_LABEL}</span>

  return (
    <div className="flex flex-wrap items-start gap-x-10 gap-y-8">
      <DownloadOption href={macUrl} label={DOWNLOAD.mac}>
        <span>{MAC_REQUIREMENT}</span>
        {macSha256 && (
          <span className="max-w-full text-xs">
            {HERO.checksumLabel} <code className="font-mono break-all select-all">{macSha256}</code>
          </span>
        )}
      </DownloadOption>
      {windowsUrl && (
        <DownloadOption href={windowsUrl} label={DOWNLOAD.windows}>
          <span>{WINDOWS_REQUIREMENT}</span>
          <span>{DOWNLOAD.windowsProcessor}</span>
          <span>{UNSIGNED_WINDOWS.note}</span>
        </DownloadOption>
      )}
    </div>
  )
}
