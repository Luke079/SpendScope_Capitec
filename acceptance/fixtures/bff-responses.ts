const period = { from: '2026-11-01', to: '2026-11-30' }

export const sessionResponse = {
  owner: {
    displayName: 'Thandi Nkosi',
    firstName: 'Thandi',
  },
  accounts: [
    {
      accountNumber: '10504281428',
      maskedNumber: '•••• 1428',
      accountName: 'Global One',
      inceptionDate: '2026-01-15',
    },
    {
      accountNumber: '10509876543',
      maskedNumber: '•••• 6543',
      accountName: 'Live Better',
      inceptionDate: '2026-10-01',
    },
  ],
}

export const overviewResponse = {
  period,
  totalSpent: 12500,
  totalInflow: 28000,
  averageSpent: 11800,
  months: [
    {
      month: '2026-09',
      from: '2026-09-01',
      to: '2026-09-30',
      totalSpent: 11000,
      totalInflow: 28000,
    },
    {
      month: '2026-10',
      from: '2026-10-01',
      to: '2026-10-31',
      totalSpent: 12600,
      totalInflow: 28000,
    },
    {
      month: '2026-11',
      from: '2026-11-01',
      to: '2026-11-30',
      totalSpent: 12500,
      totalInflow: 28000,
    },
  ],
  categories: [
    { category: 'housing', label: 'Housing', amount: 6500, count: 1, percent: 52 },
    { category: 'groceries', label: 'Groceries', amount: 2500, count: 8, percent: 20 },
    { category: 'transport', label: 'Transport', amount: 1800, count: 6, percent: 14.4 },
    { category: 'eatingOut', label: 'Eating out', amount: 1000, count: 4, percent: 8 },
    { category: 'subscriptions', label: 'Subscriptions', amount: 700, count: 3, percent: 5.6 },
  ],
}

export const categoriesResponse = {
  period,
  totalSpent: 12500,
  categories: [
    {
      category: 'housing',
      label: 'Housing',
      amount: 6500,
      count: 1,
      percent: 52,
      averageSpent: 6400,
      keywords: ['rent', 'levy', 'bond'],
    },
    {
      category: 'groceries',
      label: 'Groceries',
      amount: 2500,
      count: 8,
      percent: 20,
      averageSpent: 2300,
      keywords: ['grocery', 'groceries', 'food'],
    },
    {
      category: 'transport',
      label: 'Transport',
      amount: 1800,
      count: 6,
      percent: 14.4,
      averageSpent: 1600,
      keywords: ['fuel', 'petrol', 'trip', 'taxi'],
    },
    {
      category: 'eatingOut',
      label: 'Eating out',
      amount: 1000,
      count: 4,
      percent: 8,
      averageSpent: 900,
      keywords: ['lunch', 'dinner', 'restaurant', 'coffee'],
    },
    {
      category: 'subscriptions',
      label: 'Subscriptions',
      amount: 700,
      count: 3,
      percent: 5.6,
      averageSpent: 650,
      keywords: ['subscription', 'streaming'],
    },
  ],
}

export const transactionsResponse = {
  period,
  category: 'groceries',
  label: 'Groceries',
  keywords: ['grocery', 'groceries', 'food'],
  averageSpent: 2300,
  months: [
    {
      month: '2026-09',
      from: '2026-09-01',
      to: '2026-09-30',
      totalSpent: 2100,
      totalInflow: 0,
    },
    {
      month: '2026-10',
      from: '2026-10-01',
      to: '2026-10-31',
      totalSpent: 2500,
      totalInflow: 0,
    },
    {
      month: '2026-11',
      from: '2026-11-01',
      to: '2026-11-30',
      totalSpent: 2480,
      totalInflow: 0,
    },
  ],
  transactions: [
    {
      id: 'txn_1',
      date: '2026-11-28',
      merchant: 'Woolworths Food',
      description: 'Weekly shop',
      category: 'groceries',
      categoryLabel: 'Groceries',
      amount: -487.2,
    },
    {
      id: 'txn_2',
      date: '2026-11-26',
      merchant: 'Uber',
      description: 'Airport run',
      category: 'transport',
      categoryLabel: 'Transport',
      amount: -186.5,
    },
    {
      id: 'txn_3',
      date: '2026-11-24',
      merchant: 'Nando’s',
      description: 'Dinner',
      category: 'eatingOut',
      categoryLabel: 'Eating out',
      amount: -189,
    },
    {
      id: 'txn_4',
      date: '2026-11-22',
      merchant: 'Acme Corp Payroll',
      description: 'Monthly salary',
      category: 'income',
      categoryLabel: 'Income',
      amount: 28000,
    },
    {
      id: 'txn_5',
      date: '2026-11-18',
      merchant: 'Netflix',
      description: 'Subscription',
      category: 'subscriptions',
      categoryLabel: 'Subscriptions',
      amount: -199,
    },
    {
      id: 'txn_6',
      date: '2026-11-15',
      merchant: 'Rent',
      description: 'November rent',
      category: 'housing',
      categoryLabel: 'Housing',
      amount: -6500,
    },
    {
      id: 'txn_7',
      date: '2026-11-10',
      merchant: 'Checkers',
      description: 'Groceries',
      category: 'groceries',
      categoryLabel: 'Groceries',
      amount: -312.4,
    },
    {
      id: 'txn_8',
      date: '2026-11-05',
      merchant: 'Shell',
      description: 'Fuel',
      category: 'transport',
      categoryLabel: 'Transport',
      amount: -650,
    },
  ],
}

export const bffMocks: Record<string, unknown> = {
  '/api/session': sessionResponse,
  '/api/overview': overviewResponse,
  '/api/categories': categoriesResponse,
  '/api/transactions': transactionsResponse,
}
