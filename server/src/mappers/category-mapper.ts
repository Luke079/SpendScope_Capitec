import type { CategoryId } from '../types/dto.js'
import type { MerchantCategoryCode } from '../types/gateway.js'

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

const MCC_TO_CATEGORY: Record<MerchantCategoryCode, CategoryId> = {
  '5411': 'groceries',
  '5541': 'transport',
  '4121': 'transport',
  '5812': 'eatingOut',
  '4899': 'subscriptions',
  '6513': 'housing',
  '5912': 'health',
  '6010': 'income',
  '5999': 'shopping',
}

export function categoryFromMcc(mcc: MerchantCategoryCode): CategoryId {
  return MCC_TO_CATEGORY[mcc]
}

export function labelForCategory(category: CategoryId): string {
  return CATEGORY_LABELS[category]
}
