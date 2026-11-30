import { config } from '../config.js'
import type { Gateways } from '../gateways/index.js'
import type { TransactionDto } from '../types/dto.js'
import { HttpError } from './async-handler.js'
import { callGateway } from './call-gateway.js'
import { ALL_ACCOUNTS } from './parse-query.js'
import { toSortedTransactionDtos } from './resolve-period.js'

export async function resolveAccountNumbers(
  gateways: Gateways,
  accountNumber: string,
): Promise<string[]> {
  const summaries = await callGateway('accounts', () =>
    gateways.accounts.list(config.customerId),
  )

  if (accountNumber === ALL_ACCOUNTS) {
    return summaries.map((account) => account.accountNumber)
  }

  if (!summaries.some((account) => account.accountNumber === accountNumber)) {
    throw new HttpError(400, 'Unknown accountNumber')
  }

  return [accountNumber]
}

export async function loadTransactions(
  gateways: Gateways,
  accountNumbers: string[],
  from: string,
  to: string,
): Promise<TransactionDto[]> {
  if (accountNumbers.length === 0) return []

  if (accountNumbers.length === 1) {
    const accountNumber = accountNumbers[0]
    if (!accountNumber) return []
    const raw = await callGateway('transactions', () =>
      gateways.transactions.list({ accountNumber, from, to }),
    )
    return toSortedTransactionDtos(raw)
  }

  const settled = await Promise.allSettled(
    accountNumbers.map((accountNumber) =>
      callGateway('transactions', () =>
        gateways.transactions.list({ accountNumber, from, to }),
      ),
    ),
  )

  const batches = settled.flatMap((result) =>
    result.status === 'fulfilled' ? [result.value] : [],
  )

  if (batches.length === 0) {
    throw new HttpError(502, 'Upstream transactions failed')
  }

  return toSortedTransactionDtos(batches.flat())
}
