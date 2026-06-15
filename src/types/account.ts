export interface Account {
  id: number
  clientId: number
  accountNumber: string
  originalBalance: number
  currentBalance: number
  status: string
  isBankruptcyActive: boolean
}
export interface AccountSearchResponse {
  id: number
  accountNumber: string
  status: string
  activeBankruptcyCaseId?: number
  bankruptcyCaseNumber?: string
  debtorName?: string
  state?: string
}

export interface PagedResult<T> {
  items: T[]
  totalCount: number
  page: number
  pageSize: number
}