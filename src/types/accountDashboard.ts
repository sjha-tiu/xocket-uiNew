 
export interface AccountDashboardResponse {
  account: AccountSummaryResponse
  bankruptcy?: BankruptcySummaryResponse
  contacts: ContactResponse[]
  tasks: TaskResponse[]
  timeline: TimelineEventResponse[]
  claims: ProofOfClaimResponse[]
}

export interface AccountSummaryResponse {
  id: number
  accountNumber: string
  status: string
  currentBalance?: number
  activeBankruptcyCaseId?: number
}

export interface BankruptcySummaryResponse {
  bkid: number
  bankruptcyCaseNumber: string
  bankruptcyCaseStatus?: string
  chapter?: string
  filingDate?: string

  court?: CourtResponse
  attorney?: AttorneyResponse
  trustee?: TrusteeResponse
  debtor?: DebtorResponse
}

 export interface ContactResponse {
  id: number
  firstName?: string
  lastName?: string
  companyName?: string
  email?: string

  Phone?: string
  address1?: string
  city?: string
  state?: string
  zipCode?: string
  IsActive?: boolean
}  

export interface CourtResponse {
  bkCourtID: number
  name?: string
  shortName?: string
  city?: string
  state?: string
  address?: string
  phone?: string
  zip?: string
}

export interface AttorneyResponse {
  bkAttorneyID: number
  name?: string
  firm?: string
  city?: string
  state?: string
  address?: string
  phone?: string
  zip?: string
}

export interface TrusteeResponse {
  bkTrusteeID: number
  name?: string
  city?: string
  state?: string
  address?: string
  phone?: string
  zip?: string
}

export interface DebtorAddressResponse {
  street1?: string
  street2?: string
  city?: string
  state?: string
  zip?: string
}

export interface DebtorResponse {
  bkDebtorID: number
  fullName?: string
  firstName?: string
  middleName?: string
  lastName?: string
  ssn?: string
  last4SSN?: string
  address?: DebtorAddressResponse
}

export interface TaskResponse {
  id: number
  accountId: number
  taskType: string
  status: string
  dueDate?: string
  assignedContactId?: number
  notes?: string
  completedOnUtc?: string
}

export interface TimelineEventResponse {
  id: number
  accountId: number
  eventName: string
  eventType: string
  title: string
  description?: string
  status?: string
  eventDateUtc: string
  dueDateUtc?: string
  completedDate?: string
  notes?: string
}

export interface ClaimPaymentResponse {
  proofOfClaimId: number
  amount: number
  paymentDate: string
  checkNumber?: string
  referenceNumber?: string
}

export interface ClaimDocumentResponse {
  claimId: number
  documentType: string
}

export interface ProofOfClaimResponse {
  id: number
  accountId: number
  bankruptcyCaseId: number
  totalClaimAmount?: number
  status: string
  filedOnUtc?: string

  payments?: ClaimPaymentResponse[]
  documents?: ClaimDocumentResponse[]
}