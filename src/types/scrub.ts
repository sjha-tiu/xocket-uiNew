export interface ScrubInventoryViewResponse {
  inventoryId: number
  name: string
  status: string
  uploadedOnUtc: string
  lastRunOnUtc?: string

  totalRecords: number
  autoMatches: number
  multipleMatches: number
  noMatches: number
noMatchesResolved: number
  pendingReviews: number

  records: ScrubRecordResponse[]
}

export interface ScrubRecordResponse {
  inventoryRecordId: number

  accountNumber: string

  firstName?: string
  middleName?: string
  lastName?: string

  ssnHash?: string

  streetAddress?: string
  city?: string
  state?: string
  zipCode?: string

  accountOpenDate?: string

  matchingProcessed: boolean

  matchStatus?: string
  reviewStatus?: string

  matchScore?: number

  bkid?: number

  bankruptcyCaseNumber?: string

  rawDataJson?: string
}
