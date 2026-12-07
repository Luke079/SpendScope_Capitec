import type { CategoryId } from '../types/dto.js'

export const CATEGORY_LABELS: Record<CategoryId, string> = {
  groceries: 'Groceries',
  transport: 'Transport',
  eatingOut: 'Eating out',
  subscriptions: 'Subscriptions',
  housing: 'Housing',
  health: 'Health',
  shopping: 'Shopping',
  income: 'Income',
  other: 'Other',
}

export function labelForCategory(category: CategoryId): string {
  return CATEGORY_LABELS[category]
}

export function toCategoryId(value: string): CategoryId {
  if (!(value in CATEGORY_LABELS)) {
    throw new Error(`Unknown category ${value}`)
  }
  return value as CategoryId
}
