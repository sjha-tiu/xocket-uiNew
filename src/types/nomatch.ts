export interface NoMatchDetails {
  scrubResultId: number
  inventoryRecordId: number

  accountNumber: string

  firstName?: string | null
  middleName?: string | null
  lastName?: string | null

  state?: string | null
  zipCode?: string | null

  ssnHash?: string | null

  accountOpenDate?: string | null

  reportedOnUtc: string

  matchStatus: string
}
export interface NoMatchQueueItem {
  scrubResultId: number
  inventoryRecordId: number

  accountNumber: string

  matchStatus: string
  matchType: string
  matchScore: number

  bankruptcyCaseNumber: string
  bankruptcyStatus?: string | null

  reportedOnUtc: string
}
