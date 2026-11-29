import type { CategoryId, CategoryTotalDto, TransactionDto } from '../types/dto.js'
import { CATEGORY_LABELS } from './category-mapper.js'

export function totalSpent(transactions: TransactionDto[]): number {
  return transactions.reduce((sum, txn) => (txn.amount < 0 ? sum + Math.abs(txn.amount) : sum), 0)
}

export function totalInflow(transactions: TransactionDto[]): number {
  return transactions.reduce((sum, txn) => (txn.amount > 0 ? sum + txn.amount : sum), 0)
}

export function spentChangePct(current: number, previous: number): number | null {
  if (previous === 0) return null
  return ((current - previous) / previous) * 100
}

export function summariseCategories(transactions: TransactionDto[]): CategoryTotalDto[] {
  const spent = transactions.filter((txn) => txn.amount < 0)
  const totals = new Map<CategoryId, { amount: number; count: number }>()

  for (const txn of spent) {
    const current = totals.get(txn.category) ?? { amount: 0, count: 0 }
    current.amount += Math.abs(txn.amount)
    current.count += 1
    totals.set(txn.category, current)
  }

  const grandTotal = [...totals.values()].reduce((sum, item) => sum + item.amount, 0)

  return [...totals.entries()]
    .map(([category, item]) => ({
      category,
      label: CATEGORY_LABELS[category],
      amount: roundCurrency(item.amount),
      count: item.count,
      percent: grandTotal === 0 ? 0 : (item.amount / grandTotal) * 100,
    }))
    .sort((a, b) => b.amount - a.amount || a.label.localeCompare(b.label))
}

export function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100
}
