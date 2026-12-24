import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ModelDownloadScreen } from '../src/components/mockup/ModelDownloadScreen'
import { ProgressScreen } from '../src/components/mockup/ProgressScreen'
import { SAMPLE_LECTURE } from '../src/content/home'

const YELLOW = 'bg-app-mark'

describe('the app pictures of work going on', () => {
  it.each([
    ['a lecture', <ProgressScreen />, SAMPLE_LECTURE.title, 62],
    ['the speech model', <ModelDownloadScreen />, 'Getting Lectern ready', 39],
  ])('show a plain title with the yellow bar under it, as far as the work is: %s', (_work, screen, title, percent) => {
    const html = renderToStaticMarkup(screen)
    const [beforeTitle, afterTitle] = html.split(`>${title}<`)

    expect(beforeTitle).not.toContain(YELLOW)
    expect(afterTitle).toContain(YELLOW)
    expect(afterTitle).toContain(`style="width:${percent}%"`)
  })

  it('tell a screen reader about the bar, with the percent the picture shows', () => {
    const html = renderToStaticMarkup(<ProgressScreen />)

    expect(html).toMatch(/aria-label="[^"]*yellow bar[^"]*62 percent/)
    expect(html).toContain('62%, about 2 min left')
  })
})
