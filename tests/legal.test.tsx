import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { PRIVACY_POLICY } from '../src/content/legal/privacy'
import { TERMS_OF_USE } from '../src/content/legal/terms'
import type { LegalDocument } from '../src/content/legal/types'
import { CUSTOMER_PORTAL_URL, EMAIL_RETENTION, LICENCE, PRICING, SITE } from '../src/content/site'

/** The body of the section headed `heading`, as HTML */
function section(document: LegalDocument, heading: string): string {
  const found = document.sections.find((candidate) => candidate.heading === heading)
  if (!found) throw new Error(`no section "${heading}"`)
  return renderToStaticMarkup(<MemoryRouter>{found.body}</MemoryRouter>)
}

const portalHost = new URL(CUSTOMER_PORTAL_URL).host

describe('privacy policy', () => {
  const sent = section(PRIVACY_POLICY, 'What Lectern sends over the internet')
  const website = section(PRIVACY_POLICY, 'This website')

  it('says the key and the free lecture count stay on the computer, the count in the Keychain or Credential Manager', () => {
    const local = section(PRIVACY_POLICY, 'What stays on your computer')

    expect(local).toContain('your licence key')
    expect(local).toContain('Keychain')
    expect(local).toContain('Windows Credential Manager')
    expect(local).toContain(`${PRICING.freeLectures} free lectures`)
    expect(local).toContain('checking it sends nothing')
  })

  it('says renewing sends the licence number alone, at most once an hour, within the grace days', () => {
    expect(sent).toContain('licence number alone, at most once an hour')
    expect(sent).toContain(`${LICENCE.renewalGraceDays} days`)
  })

  it('says the app opens Stripe, not this website, to buy or manage a plan', () => {
    expect(sent).toContain('payment page or customer portal in your browser')
    expect(sent).not.toContain('opens our website')
  })

  it('names the customer portal and how the thank-you page keeps the checkout reference', () => {
    expect(website).toContain(`href="${CUSTOMER_PORTAL_URL}"`)
    expect(website).toContain(portalHost)
    expect(website).toContain('until you close it')
    expect(website).toContain('light or dark choice')
  })

  it('says the licence service uses the IP address only for its limit, in the text and the legal basis', () => {
    expect(website).toContain('only to limit how many requests')
    expect(section(PRIVACY_POLICY, 'Why we may use this data')).toContain('limit on requests to the licence service')
  })

  it('says a login made inside Lectern stays on the computer until the student signs out, in every section it matters', () => {
    const logins = section(PRIVACY_POLICY, 'Your logins')

    expect(section(PRIVACY_POLICY, 'What stays on your computer')).toContain('the logins you make inside Lectern')
    expect(logins).toContain('in a window inside Lectern')
    expect(logins).toContain('until you sign out')
    expect(logins).toContain('Lectern does not keep your passwords')
    expect(section(PRIVACY_POLICY, 'How long we keep it')).toContain('until you sign out')
    expect(section(PRIVACY_POLICY, 'Your rights')).toContain('sign out')
  })

  it("says a browser's login is read only if the student turns that on", () => {
    expect(section(PRIVACY_POLICY, 'Your logins')).toContain('off unless you turn it on')
  })

  it('says when the app sends the key itself, now and in 0.4.1 and earlier', () => {
    expect(sent).toContain('Only when you press Show your computers')
    expect(sent).toContain('In Lectern 0.4.1 and earlier, opening the Licence tab')
  })

  it('says in one sentence what 0.4.1 and earlier do instead', () => {
    const logins = section(PRIVACY_POLICY, 'Your logins')

    expect(logins).toContain('Lectern 0.4.1 and earlier has no login window')
    expect(logins.match(/cookies\.txt/g)).toHaveLength(1)
  })

  it('says where a transcript is kept when the folder for transcripts cannot be used', () => {
    expect(section(PRIVACY_POLICY, 'What stays on your computer')).toContain('if that one cannot be used, in one of its own')
  })

  it('says what Write to us puts in the email, and that the student sends it', () => {
    expect(sent).toContain('Write to us')
    expect(sent).toContain(`email to ${SITE.supportEmail} in your own mail app`)
    expect(sent).toContain('version and your system, macOS or Windows, in the subject')
    expect(sent).toContain('Nothing is sent until you send it')
  })

  it('says what happens to emails people send us, why we may keep them and who handles them', () => {
    const emails = section(PRIVACY_POLICY, 'When you write to us')

    expect(emails).toContain('to answer you, to fix what you report, to improve Lectern and, if needed')
    expect(emails).toContain('meet our legal obligations or settle a dispute. We never use it for advertising.')
    expect(section(PRIVACY_POLICY, 'Why we may use this data')).toContain('(article 6(1)(c) GDPR)')
    expect(section(PRIVACY_POLICY, 'Why we may use this data')).toContain('defending our rights (article 6(1)(f) GDPR)')
    expect(emails).toContain(
      'Cloudflare receives emails to our addresses and passes them on to our mailbox, which is at Resend. We also answer you from there.',
    )
    expect(section(PRIVACY_POLICY, 'Why we may use this data')).toContain('Emails about a purchase or a licence')
  })

  it('says who runs our mailbox, where, and what protects the transfer', () => {
    const recipients = section(PRIVACY_POLICY, 'Who receives it')

    expect(recipients).toContain('and Resend. We do not sell data')
    expect(recipients).toContain(
      'Our mailbox is provided by Plus Five Five, Inc., which runs Resend, in the United States. Resend stores emails there. It says it complies with the EU-US Data Privacy Framework, and its contract with us includes the European Commission',
    )
    expect(recipients).toContain('standard contractual clauses, which also cover transfers from Switzerland.')
    expect(recipients).not.toContain('Google')
  })

  it('says how long emails to us are kept', () => {
    expect(section(PRIVACY_POLICY, 'How long we keep it')).toContain(
      `Emails you send us: ${EMAIL_RETENTION}, or longer if a dispute or the law requires it, until that ends.`,
    )
  })
})

describe('terms of use', () => {
  it('links the customer portal for changing the card or cancelling', () => {
    expect(section(TERMS_OF_USE, 'Plans and payment')).toContain(`href="${CUSTOMER_PORTAL_URL}"`)
  })

  it('says a Monthly or Yearly key is renewed within the grace days, and falls back to the free lectures', () => {
    const licence = section(TERMS_OF_USE, 'Your licence')

    expect(licence).toContain('checked on your computer')
    expect(licence).toContain(`${PRICING.macsPerLicence} computers, Mac or Windows`)
    expect(licence).toContain(`${LICENCE.renewalGraceDays} days`)
    expect(licence).toContain('free lectures you have left')
  })
})
