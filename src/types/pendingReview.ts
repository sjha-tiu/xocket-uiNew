export interface PendingReviewItem {
  scrubResultId: number
  inventoryRecordId: number

  accountNumber: string
  ssnHash?: string | null

  firstName?: string | null
  middleName?: string | null
  lastName?: string | null

  streetAddress?: string | null
  city?: string | null
  state?: string | null
  zipCode?: string | null

  bankruptcyCaseNumber?: string | null

  dateOfBirth?: string | null

  matchStatus: string
  reviewStatus: string

  matchScore: number
  matchType: string
  matchGroupId:string
}