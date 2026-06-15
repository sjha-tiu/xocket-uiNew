export interface DashboardMetrics {
  autoMatchs: number
  pendingReviews: number

  acceptedReviews: number

  rejectedReviews: number

  openClaims: number

  filedClaims: number

  paidClaims: number

  openTasks: number

  completedTasks: number

  activeBankruptcies: number

  openLegalReviews: number

  openPocTasks: number

  reopenedCases: number

  convertedCases: number

  scrubsRunToday: number

  matchesFoundToday: number
}

export interface DashboardActivity {
  id: number

  eventType: string

  title: string

  description?: string

  eventDateUtc: string
}