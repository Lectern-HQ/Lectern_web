import { DOWNLOAD } from '../../content/home'
import { MAC_REQUIREMENT, WINDOWS_REQUIREMENT } from '../../content/site'
import { SECTION_IDS, anchor } from '../../routes'
import { DOWNLOADS_CLOSED_LABEL } from '../layout/SiteHeader'
import { ButtonLink } from '../ui/ButtonLink'
import { TextLink } from '../ui/TextLink'

interface DownloadOptionsProps {
  /** Null while downloads are closed */
  macUrl: string | null
  /** Null while downloads are closed or the published release has no Windows installer */
  windowsUrl: string | null
}

/** One system's button with its requirement under it */
function DownloadOption({ href, label, requirement }: { href: string; label: string; requirement: string }) {
  return (
    <div className="flex flex-col gap-3">
      <ButtonLink href={href} className="min-h-13 justify-center px-7 text-[17px]">
        {label}
      </ButtonLink>
      <span>{requirement}</span>
    </div>
  )
}

/** The downloads side by side, equally wide, and stacked over the whole width on a phone; one quiet label while downloads are closed */
export function DownloadOptions({ macUrl, windowsUrl }: DownloadOptionsProps) {
  if (!macUrl) return <span className="text-sm text-muted">{DOWNLOADS_CLOSED_LABEL}</span>

  return (
    <div className="flex flex-col gap-5 text-sm text-muted">
      <div className="grid auto-cols-[18rem] grid-flow-col gap-x-7 gap-y-6 max-compact:auto-cols-fr max-compact:grid-flow-row">
        <DownloadOption href={macUrl} label={DOWNLOAD.mac} requirement={MAC_REQUIREMENT} />
        {windowsUrl && <DownloadOption href={windowsUrl} label={DOWNLOAD.windows} requirement={WINDOWS_REQUIREMENT} />}
      </div>
      {windowsUrl && (
        <p>
          {DOWNLOAD.windowsNote}{' '}
          <TextLink inline href={anchor(SECTION_IDS.faq)}>
            {DOWNLOAD.windowsNoteLink}
          </TextLink>
          .
        </p>
      )}
    </div>
  )
}
