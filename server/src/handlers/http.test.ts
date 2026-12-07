import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { after, before, describe, it } from 'node:test'
import { createApp } from '../app.js'

let base = ''
let close: () => Promise<void> = async () => {}

before(async () => {
  const server = createServer(createApp())
  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve())
  })
  const address = server.address() as AddressInfo
  base = `http://127.0.0.1:${address.port}`
  close = () =>
    new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()))
    })
})

after(async () => {
  await close()
})

describe('http api', () => {
  it('returns the mocked customer session', async () => {
    const response = await fetch(`${base}/api/session`)
    const body = (await response.json()) as { owner: { firstName: string } }

    assert.equal(response.status, 200)
    assert.equal(body.owner.firstName, 'Thandi')
  })

  it('returns the November statement for a known account', async () => {
    const response = await fetch(`${base}/api/overview?accountNumber=all&month=2026-11`)
    const body = (await response.json()) as { month: string; basis: string }

    assert.equal(response.status, 200)
    assert.equal(body.month, '2026-11')
    assert.equal(body.basis, 'statement')
  })

  it('rejects a month the statement core cannot address', async () => {
    const response = await fetch(`${base}/api/overview?accountNumber=all&month=nope`)
    const body = (await response.json()) as { error: string }

    assert.equal(response.status, 400)
    assert.equal(body.error, 'Invalid month')
  })

  it('rejects an account that is not on the customer', async () => {
    const response = await fetch(`${base}/api/overview?accountNumber=999&month=2026-11`)
    const body = (await response.json()) as { error: string }

    assert.equal(response.status, 404)
    assert.equal(body.error, 'Unknown account')
  })
})
