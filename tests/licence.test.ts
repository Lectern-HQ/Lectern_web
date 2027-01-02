import { describe, expect, it, vi } from 'vitest'
import { LICENCE_SERVICE_URL } from '../src/content/site'
import { activationLink, fetchLicence, postToService, recoverLicence } from '../src/lib/licence'

function respond(status: number, body: unknown = {}) {
  return vi.fn(async () => new Response(JSON.stringify(body), { status }))
}

describe('fetchLicence', () => {
  it('returns the key and plan from the licence service', async () => {
    const fetcher = respond(200, { key: 'a.b', plan: 'yearly', expires: '2027-01-01T00:00:00.000Z' })

    const state = await fetchLicence('cs_test_1', fetcher)

    expect(state).toEqual({ status: 'ready', key: 'a.b', plan: 'yearly' })
    expect(fetcher).toHaveBeenCalledWith(`${LICENCE_SERVICE_URL}/key?session_id=cs_test_1`)
  })

  it('reports a payment that is still clearing', async () => {
    expect(await fetchLicence('cs', respond(202))).toEqual({ status: 'processing' })
  })

  it('reports a checkout link that has expired', async () => {
    expect(await fetchLicence('cs', respond(410, { error: 'session_expired' }))).toEqual({ status: 'expired' })
  })

  it('reports a plan that is not active or not paid', async () => {
    expect(await fetchLicence('cs', respond(409, { error: 'not_paid' }))).toEqual({ status: 'inactive' })
  })

  it.each([
    ['an error status', respond(404)],
    ['a body without a key', respond(200, { plan: 'monthly' })],
    ['a network failure', vi.fn(async () => Promise.reject(new Error('offline')))],
  ])('fails on %s', async (_case, fetcher) => {
    expect(await fetchLicence('cs', fetcher as unknown as typeof fetch)).toEqual({ status: 'failed' })
  })
})

describe('recoverLicence', () => {
  it('sends the email and receipt number to the licence service and returns the key', async () => {
    const fetcher = respond(200, { key: 'a.b', plan: 'semester', expires: '2027-05-08T00:00:00.000Z' })

    const state = await recoverLicence('a@b.c', '1234-5678', fetcher)

    expect(state).toEqual({ status: 'ready', key: 'a.b', plan: 'semester' })
    expect(fetcher).toHaveBeenCalledWith(`${LICENCE_SERVICE_URL}/recover`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'a@b.c', receiptNumber: '1234-5678' }),
    })
  })

  it('reports details that match no purchase', async () => {
    expect(await recoverLicence('a@b.c', '1', respond(404, { error: 'not_found' }))).toEqual({ status: 'notFound' })
  })

  it.each([
    ['a plan that is not active', 409, 'subscription_inactive', 'inactive'],
    ['a paused plan', 409, 'subscription_paused', 'inactive'],
    ['a payment still clearing', 202, 'processing', 'processing'],
    ['too many tries', 429, 'too_many_requests', 'tooManyTries'],
  ])('tells %s apart from a service it cannot reach', async (_case, code, error, status) => {
    expect(await recoverLicence('a@b.c', '1234-5678', respond(code, { error }))).toEqual({ status })
  })

  it.each([
    ['an error of the service', respond(502, { error: 'upstream_error' })],
    ['a body without a key', respond(200, { plan: 'monthly' })],
    ['a network failure', vi.fn(async () => Promise.reject(new Error('offline')))],
  ])('fails on %s', async (_case, fetcher) => {
    expect(await recoverLicence('a@b.c', '1234-5678', fetcher as unknown as typeof fetch)).toEqual({ status: 'failed' })
  })
})

describe('postToService', () => {
  it('posts the body as JSON to the path on the licence service and answers the response', async () => {
    const fetcher = respond(200, { ok: true })

    const response = await postToService('/macs', { key: 'a.b' }, fetcher)

    expect(response.status).toBe(200)
    expect(fetcher).toHaveBeenCalledWith(`${LICENCE_SERVICE_URL}/macs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: 'a.b' }),
    })
  })

  it('leaves a network failure to the caller', async () => {
    const fetcher = vi.fn(async () => Promise.reject(new Error('offline')))

    await expect(postToService('/macs', {}, fetcher as unknown as typeof fetch)).rejects.toThrow('offline')
  })
})

describe('activationLink', () => {
  it('keeps . _ - and escapes + / = so the app reads the key back unchanged', () => {
    const key = 'a.b_c-d+e/f='

    const link = activationLink(key)

    expect(link).toBe('lectern://activate?key=a.b_c-d%2Be%2Ff%3D')
    expect(new URL(link).searchParams.get('key')).toBe(key)
  })
})
