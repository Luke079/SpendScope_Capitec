import type { CategoryId, TransactionDto } from '../types/dto.js'
import { centsToRand } from './money.js'

type PostedTransaction = {
  id: string
  postedAt: string
  merchant: string
  description: string
  amountCents: number
}

export function toTransactionDto(
  transaction: PostedTransaction,
  category: CategoryId,
  categoryLabel: string,
  accountName: string,
): TransactionDto {
  return {
    id: transaction.id,
    date: transaction.postedAt.slice(0, 10),
    accountName,
    merchant: transaction.merchant,
    description: transaction.description,
    category,
    categoryLabel,
    amount: centsToRand(transaction.amountCents),
  }
}
