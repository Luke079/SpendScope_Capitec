const ACCOUNT_IDS: Record<string, string> = {
  '10504281428': 'acc_global_one',
  '10509876543': 'acc_live_better',
}

export function accountIdsFor(accountNumber: string): string[] {
  if (accountNumber === 'all') return Object.values(ACCOUNT_IDS)
  const accountId = ACCOUNT_IDS[accountNumber]
  return accountId ? [accountId] : []
}
