import { readFileSync } from 'node:fs'
import path from 'node:path'

const FIXTURES_DIR = path.join(__dirname, '../fixtures')

export function loadFixtures<T extends string>(names: readonly T[]): Record<T, unknown> {
  const fixtures = {} as Record<T, unknown>
  for (const name of names) {
    const filePath = path.join(FIXTURES_DIR, `${name}.json`)
    fixtures[name] = JSON.parse(readFileSync(filePath, 'utf8')) as unknown
  }
  return fixtures
}
