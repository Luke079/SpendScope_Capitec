import type { CategoryId } from '../types/dto.js'

export type GatewayCategoryBucket = {
  categoryId: CategoryId
  spendCents: number
  incomeCents: number
  transactionCount: number
}

export function mergeBuckets(groups: GatewayCategoryBucket[][]): GatewayCategoryBucket[] {
  const totals = new Map<CategoryId, GatewayCategoryBucket>()

  for (const group of groups) {
    for (const bucket of group) {
      const current = totals.get(bucket.categoryId) ?? {
        categoryId: bucket.categoryId,
        spendCents: 0,
        incomeCents: 0,
        transactionCount: 0,
      }
      current.spendCents += bucket.spendCents
      current.incomeCents += bucket.incomeCents
      current.transactionCount += bucket.transactionCount
      totals.set(bucket.categoryId, current)
    }
  }

  return [...totals.values()].sort((a, b) => a.categoryId.localeCompare(b.categoryId))
}
