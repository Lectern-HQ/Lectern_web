import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { FAQ } from '../src/content/faq'
import { SAMPLE_LECTURE, SAMPLE_SEARCH, STORY } from '../src/content/home'
import { LEGAL_NOTICE } from '../src/content/legal/notice'
import { PRIVACY_POLICY } from '../src/content/legal/privacy'
import { TERMS_OF_USE } from '../src/content/legal/terms'
import { THANKS_COPY } from '../src/content/thanks'
import { YOUR_MACS_COPY } from '../src/content/yourMacs'

/** `node` as HTML, with the router its links need */
function html(node: React.ReactNode): string {
  return renderToStaticMarkup(<MemoryRouter>{node}</MemoryRouter>)
}

/** The FAQ's answer to `question` */
function answer(question: string): string {
  const found = FAQ.find((entry) => entry.question === question)
  if (!found) throw new Error(`no question "${question}"`)
  return html(found.answer)
}

/** Every text about the app, page by page */
const PAGES = {
  faq: FAQ.map((entry) => entry.question + html(entry.answer)).join(' '),
  story: JSON.stringify(STORY),
  thanks: JSON.stringify(THANKS_COPY),
  yourMacs: JSON.stringify(YOUR_MACS_COPY) + YOUR_MACS_COPY.freesLeft(1),
  privacy: PRIVACY_POLICY.summary + PRIVACY_POLICY.sections.map((section) => html(section.body)).join(' '),
  terms: TERMS_OF_USE.summary + TERMS_OF_USE.sections.map((section) => html(section.body)).join(' '),
  notice: LEGAL_NOTICE.summary + LEGAL_NOTICE.sections.map((section) => html(section.body)).join(' '),
}

describe('the texts about the app', () => {
  it.each(Object.entries(PAGES))('say nothing the app no longer does: %s', (_page, text) => {
    expect(text).not.toContain('never type a password')
    expect(text).not.toContain('login you already have')
    // It has no player
    expect(text).not.toContain('Jump to that moment')
    // Settings is one page now, and it never showed the key itself
    expect(text).not.toContain('Settings, Licence')
  })

  it('say the student logs in inside Lectern, and that a browser is an option', () => {
    expect(answer('How does it get my lecture?')).toContain('a window inside Lectern')
    expect(answer('How does it get my lecture?')).toContain('off by default')
    expect(STORY.link.body).toContain('inside Lectern')
  })

  it('ask for the free space the app asks for, which is more than the model', () => {
    expect(answer('How big is the speech model?')).toContain('1.9 GB of free space')
  })

  it('send a buyer without their key to the lost key page, as the app does not show it', () => {
    expect(answer('I lost my licence key. Can I get it back?')).toContain('receipt number')
    expect(THANKS_COPY.expired).toContain('receipt number')
  })
})

describe('the sample transcript', () => {
  it('has as many matches as the search says', () => {
    const text = SAMPLE_LECTURE.entries.map((entry) => ('text' in entry ? entry.text : '')).join(' ')
    const matches = text.split(SAMPLE_SEARCH.term).length - 1

    expect(SAMPLE_SEARCH.position).toBe(`1 of ${matches}`)
  })
})
