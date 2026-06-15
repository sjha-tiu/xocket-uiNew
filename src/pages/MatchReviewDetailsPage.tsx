import {
  useEffect,
  useState,
} from 'react'

import {
  useNavigate,
  useParams,
} from 'react-router-dom'

import { PageHeader } from '@/components/shared/PageHeader'
import { AppCard } from '@/components/ui/AppCard'

import {
  getMultipleMatchDetail,
  acceptMatchReview,
} from '@/services/queueService'

interface Candidate {
  scrubResultId: number
  matchReviewId:number
  bankruptcyCaseId: number
  bankruptcyCaseNumber: string
  matchType: string
  matchScore: number
  bankruptcyStatus?: string
  chapter?: string
  filingDate?: string

  debtorFirstName?: string
  debtorMiddleName?: string
  debtorLastName?: string

  last4Ssn?: string

  debtorAddress?: string
  debtorCity?: string
  debtorState?: string
  debtorZipCode?: string
  activeBankruptcy: boolean
}

interface DetailResponse {
  matchGroupId: string

  inventoryRecordId: number

  accountNumber: string

  uploadedFirstName?: string
  uploadedMiddleName?: string
  uploadedLastName?: string

  uploadedState?: string
  uploadedZipCode?: string

  uploadedSsn?: string
 bankruptcyCaseNumber? :string
  accountOpenDate?: string

  candidates: Candidate[]
}

export default function
MultipleMatchDetailPage() {
  const navigate =
    useNavigate()


    async function handleAccept(
  matchReviewId: number, 
) {
  try {
    await acceptMatchReview(
      matchReviewId, 
    )

    navigate(
      '/matching/multiple',
    )
  } catch (error) {
    console.error(error)
  }
}

  const {
    matchGroupId,
  } = useParams()

  const [
    detail,
    setDetail,
  ] =
    useState<
      DetailResponse | null
    >(null)

  const [
    loading,
    setLoading,
  ] =
    useState(false)

  useEffect(() => {
    async function load() {
      if (!matchGroupId)
      {
        return
      }

      try {
        setLoading(true)

        const response =
          await getMultipleMatchDetail(
            matchGroupId,
          )
        console.log(response)
        setDetail(
          response,
        )
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [matchGroupId])

  if (loading) {
    return (
      <div>
        Loading...
      </div>
    )
  }

  if (!detail) {
    return (
      <div>
        No record found.
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title="Multiple Match Review"
        description="Review candidate bankruptcies and select the correct match."
      />

      <AppCard>
        <div
          className="
            grid
            grid-cols-2
            gap-4
          "
        >
          <div>
            <strong>
              Account Number
            </strong>

            <div>
              {
                detail.accountNumber
              }
            </div>
          </div>
          <div>
            <strong>
              Bankruptcy Case Number
            </strong>

            <div>
              {
                detail.bankruptcyCaseNumber
              }
            </div>
          </div>
          <div>
            <strong>
              Account Open Date
            </strong>

            <div>
              {
                detail.accountOpenDate
              }
            </div>
          </div>

          <div>
            <strong>
              Name
            </strong>

            <div>
              {[
                detail.uploadedFirstName,
                detail.uploadedMiddleName,
                detail.uploadedLastName,
              ]
                .filter(Boolean)
                .join(' ')}
            </div>
          </div>

          <div>
            <strong>
              SSN
            </strong>

            <div>
              {
                detail.uploadedSsn
              }
            </div>
          </div>

          <div>
            <strong>
              State
            </strong>

            <div>
              {
                detail.uploadedState
              }
            </div>
          </div>

          <div>
            <strong>
              Zip
            </strong>

            <div>
              {
                detail.uploadedZipCode
              }
            </div>
          </div>
        </div>
      </AppCard>

      <div className="h-6" />

     {detail.candidates.map(
  (candidate) => (
    <AppCard
      key={
        candidate.scrubResultId
      }
    >
      <div
        className={`
          rounded-lg
          p-4
          border-l-4
          ${
            candidate.activeBankruptcy
              ? `
                border-green-500
                bg-green-500/10
              `
              : `
                border-slate-600
              `
          }
        `}
      >
        <div
          className="
            flex
            justify-between
            items-start
          "
        >
          <div
            className="
              space-y-2
            "
          >
            <h3
              className="
                text-lg
                font-semibold
              "
            >
              {
                candidate.bankruptcyCaseNumber
              }
            </h3>

            <div
              className="
                font-semibold
              "
            >
              Match Score:{' '}
              <span
                className="
                  text-blue-400
                "
              >
                {
                  candidate.matchScore
                }%
              </span>
            </div>

            <div>
              Match Type:{' '}
              {
                candidate.matchType
              }
            </div>

            <div>
              Chapter:{' '}
              {
                candidate.chapter
              }
            </div>

            <div>
              Bankruptcy Status:{' '}
              {
                candidate.bankruptcyStatus
              }
            </div>

            <div>
              Filing Date:{' '}
              {
                candidate.filingDate
              }
            </div>

            <div>
              Debtor:{' '}
              {[
                candidate.debtorFirstName,
                candidate.debtorMiddleName,
                candidate.debtorLastName,
              ]
                .filter(Boolean)
                .join(' ')}
            </div>

            <div>
              Address:{' '}
              {
                candidate.debtorAddress
              }
              {', '}
              {
                candidate.debtorCity
              }
              {', '}
              {
                candidate.debtorState
              }
              {' '}
              {
                candidate.debtorZipCode
              }
            </div>

            <div>
              Last4 SSN:{' '}
              {
                candidate.last4Ssn
              }
            </div>
          </div>

          <div
            className="
              flex
              flex-col
              items-end
              gap-3
            "
          >
            {candidate.activeBankruptcy && (
              <span
                className="
                  px-3
                  py-1
                  rounded-full
                  text-xs
                  font-semibold
                  bg-green-600
                  text-white
                "
              >
                ACTIVE
              </span>
            )}

            <button
              className="
                px-4
                py-2
                rounded-lg
                border
                hover:bg-white/10
                transition-colors
              "
              onClick={() =>
                handleAccept(
                  candidate.matchReviewId,
                )
              }
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </AppCard>
  ),
)}
             
    </>
  )
}