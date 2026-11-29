import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export function loadJson<T>(fromMetaUrl: string, relativePath: string): T {
  const filePath = join(dirname(fileURLToPath(fromMetaUrl)), relativePath)
  return JSON.parse(readFileSync(filePath, 'utf8')) as T
}
