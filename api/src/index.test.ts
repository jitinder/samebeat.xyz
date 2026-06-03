import { test, expect } from 'vitest'
import app from './index'

test('GET /healthz', async () => {
    const res = await app.request('/healthz')
    expect(res.status).toBe(200)
    expect(await res.text()).toBe('OK')
})

test('GET /spec', async () => {
    const res = await app.request('/spec')
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json).toBeDefined()
    expect(json.openapi).toBe('3.0.0')
    expect(json.info.title).toBe('SameBeat API')
    expect(json.info.description).toBe('API for the SameBeat project')
})

test('GET /docs', async () => {
    const res = await app.request('/docs')
    expect(res.status).toBe(200)
})