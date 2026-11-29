import type {
  CategoriesResponseDto,
  CustomerDto,
  OverviewDto,
  PeriodQuery,
  TransactionQuery,
  TransactionsResponseDto,
} from '../types/api.ts'

class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

function toSearch(params: Record<string, string | undefined>): string {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value) search.set(key, value)
  }
  const encoded = search.toString()
  return encoded ? `?${encoded}` : ''
}

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(path)
  if (!response.ok) {
    let message = `Request failed (${response.status})`
    try {
      const body = (await response.json()) as { error?: string }
      if (body.error) message = body.error
    } catch {
      // keep fallback message
    }
    throw new ApiError(response.status, message)
  }
  return (await response.json()) as T
}

export const api = {
  getCustomer: () => getJson<CustomerDto>('/api/customer'),
  getOverview: (query: PeriodQuery) =>
    getJson<OverviewDto>(`/api/overview${toSearch(query)}`),
  getTransactions: (query: TransactionQuery) =>
    getJson<TransactionsResponseDto>(`/api/transactions${toSearch(query)}`),
  getCategories: (query: PeriodQuery) =>
    getJson<CategoriesResponseDto>(`/api/categories${toSearch(query)}`),
}
