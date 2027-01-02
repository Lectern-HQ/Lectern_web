import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'
import { HomePage } from '../src/pages/HomePage'
import { SECTION_IDS } from '../src/routes'

it('has the title and the downloads inside the content that Skip to content jumps to', () => {
  const page = renderToStaticMarkup(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  )
  const main = page.slice(page.indexOf(`<main id="${SECTION_IDS.main}"`), page.indexOf('</main>'))

  expect(main).toContain('<h1')
  expect(main).toContain(`id="${SECTION_IDS.download}"`)
})
