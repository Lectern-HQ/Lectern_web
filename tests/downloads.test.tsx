import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { DownloadOptions } from '../src/components/home/DownloadOptions'
import { DocumentPage } from '../src/components/layout/DocumentPage'
import { DOWNLOADS_CLOSED_LABEL, SiteHeader } from '../src/components/layout/SiteHeader'
import { FAQ, checkDownloadEntry } from '../src/content/faq'
import { DOWNLOAD, WINDOWS_WARNING } from '../src/content/home'
import {
  DOWNLOADS_OPEN,
  MAC_REQUIREMENT,
  RELEASE,
  WINDOWS_REQUIREMENT,
  downloadSha256For,
  downloadUrlFor,
  requirementLine,
} from '../src/content/site'
import { DOWNLOAD_PAGE, SECTION_IDS, anchor } from '../src/routes'
import release from 'virtual:release'

const DMG_URL = 'https://github.com/Lectern-HQ/Lectern_web/releases/download/v0.4.2/Lectern_mac_universal.dmg'
const WINDOWS_URL = 'https://github.com/Lectern-HQ/Lectern_web/releases/download/v0.4.2/Lectern_windows_setup.exe'
const DMG_SHA256 = 'a3a1787b9ed71e5a6af9b0a5e1e190a474aebd14e1cfaa249cb3414094280966'

/** The header as the home page draws it, with `downloadHref` */
function headerWith(downloadHref: string | null): string {
  return renderToStaticMarkup(
    <SiteHeader homeHref="#top" links={[]} downloadHref={downloadHref} downloadLabel="Download for Mac" />,
  )
}

describe('downloadUrlFor', () => {
  it('gives no link while downloads are closed', () => {
    expect(downloadUrlFor(false, DMG_URL)).toBeNull()
  })

  it("gives the DMG's link once downloads are open", () => {
    expect(downloadUrlFor(true, DMG_URL)).toBe(DMG_URL)
  })

  it('is what the site uses', () => {
    expect(RELEASE.downloadUrl).toBe(downloadUrlFor(DOWNLOADS_OPEN))
  })
})

describe('downloadSha256For', () => {
  it('gives no hash while downloads are closed', () => {
    expect(downloadSha256For(false, DMG_SHA256)).toBeNull()
  })

  it("gives the DMG's hash once downloads are open", () => {
    expect(downloadSha256For(true, DMG_SHA256)).toBe(DMG_SHA256)
  })

  it('is what the site uses', () => {
    expect(RELEASE.downloadSha256).toBe(downloadSha256For(DOWNLOADS_OPEN))
  })
})

describe('the FAQ answer on checking the download', () => {
  it('gives the command and the hash to compare with', () => {
    const html = renderToStaticMarkup(<>{checkDownloadEntry(DMG_SHA256).answer}</>)

    expect(html).toContain('shasum -a 256')
    expect(html).not.toContain('top of this page')
    expect(html).toContain(DMG_SHA256)
  })
})

describe('the header', () => {
  it('shows Coming soon and no DMG link while downloads are closed', () => {
    const html = headerWith(null)

    expect(html).toContain(DOWNLOADS_CLOSED_LABEL)
    expect(html).not.toContain('.dmg')
  })

  it('links to the DMG once downloads are open', () => {
    const html = headerWith(DMG_URL)

    expect(html).toContain(`href="${DMG_URL}"`)
    expect(html).toContain('Download for Mac')
  })
})

describe('the Windows installer link', () => {
  it('is what the site uses, absent while downloads are closed', () => {
    expect(downloadUrlFor(false, WINDOWS_URL)).toBeNull()
    expect(RELEASE.windowsUrl).toBe(downloadUrlFor(DOWNLOADS_OPEN, release.windowsUrl))
  })
})

describe('the requirement line', () => {
  it('adds the size once it is set', () => {
    expect(requirementLine('macOS 13 Ventura or later', 62)).toBe('macOS 13 Ventura or later · 62 MB')
  })

  it('leaves the size out while it is null', () => {
    expect(requirementLine('64-bit Windows 10 or 11', null)).toBe('64-bit Windows 10 or 11')
  })

  it('no longer says Apple Silicon only', () => {
    expect(MAC_REQUIREMENT).toMatch(/^macOS 13 Ventura or later/)
    expect(`${MAC_REQUIREMENT}${WINDOWS_REQUIREMENT}`).not.toContain('Apple Silicon')
  })
})

describe('the download block', () => {
  function block(macUrl: string | null, windowsUrl: string | null): string {
    return renderToStaticMarkup(<DownloadOptions macUrl={macUrl} windowsUrl={windowsUrl} />)
  }

  it('offers the Mac and the Windows download, each with its requirement, and one line on Windows that leads to the questions', () => {
    const html = block(DMG_URL, WINDOWS_URL)

    expect(html).toContain(`href="${DMG_URL}"`)
    expect(html).toContain(`href="${WINDOWS_URL}"`)
    expect(html).toContain(DOWNLOAD.mac)
    expect(html).toContain(DOWNLOAD.windows)
    expect(html).toContain(MAC_REQUIREMENT)
    expect(html).toContain(WINDOWS_REQUIREMENT)
    expect(html).toContain('Not for ARM PCs.')
    expect(html).toContain(`href="${anchor(SECTION_IDS.faq)}"`)
  })

  it('leaves the checksum, processor and warning details to the FAQ', () => {
    const html = block(DMG_URL, WINDOWS_URL)

    expect(html).not.toContain('SHA-256')
    expect(html).not.toContain('AVX2')
    expect(html).not.toContain('Run anyway')
  })

  it('offers only the Mac while the published release has no Windows installer', () => {
    const html = block(DMG_URL, null)

    expect(html).toContain(DOWNLOAD.mac)
    expect(html).not.toContain(DOWNLOAD.windows)
    expect(html).not.toContain('ARM')
  })

  it('carries no link while downloads are closed', () => {
    const html = block(null, null)

    expect(html).toContain(DOWNLOADS_CLOSED_LABEL)
    expect(html).not.toContain('href=')
  })

  it('has the FAQ entry on the Windows warning that its line points to', () => {
    expect(FAQ.map(({ question }) => question)).toContain(WINDOWS_WARNING.question)
  })
})

describe('download buttons away from home', () => {
  it('go to the home page download block, not to the DMG', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <DocumentPage title="Terms" subtitle="Updated">
          text
        </DocumentPage>
      </MemoryRouter>,
    )

    expect(html).toContain(`href="${DOWNLOAD_PAGE}"`)
    expect(html).not.toContain('.dmg')
  })
})
