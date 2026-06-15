import {
  useEffect,
  useState,
} from 'react'

import {
  useParams,
} from 'react-router-dom'

import {
  PageHeader,
} from '@/components/shared/PageHeader'

import {
  AppCard,
} from '@/components/ui/AppCard'

import {
  PrimaryButton,
} from '@/components/ui/PrimaryButton'

import {
  getNoMatchDetails,
  resolveNoMatch,
} from '@/services/queueService'

import type { 
  NoMatchDetails,
} from '@/types/nomatch'

export default function NoMatchDetailsPage() {
  const { scrubResultId } =
    useParams()

 const [record, setRecord] =
  useState<NoMatchDetails | null>(
    null,
  )

  const [loading, setLoading] =
    useState(true)

  useEffect(() => {
    loadData()
  }, [scrubResultId])

  async function loadData() {
    try {
      setLoading(true)

      const response =
        await getNoMatchDetails(
          Number(scrubResultId),
        )

      setRecord(
        response,
      )
    } finally {
      setLoading(false)
    }
  }

  async function handleReviewed() {
    await resolveNoMatch(
      Number(scrubResultId), 
    )

    await loadData()
  }

  if (loading) {
    return (
      <div>
        Loading...
      </div>
    )
  }

  if (!record) {
    return (
      <div>
        Record not found
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title={`No Match #${record.scrubResultId}`}
        description="No Match Review"
      />

      <AppCard>
        <div className="grid grid-cols-2 gap-6">

          <div>
            <strong>
              Account Number:
            </strong>{' '}
            {
              record.accountNumber
            }
          </div>

          <div>
            <strong>
              First Name:
            </strong>{' '}
            {
              record.firstName
            }
          </div>

          <div>
            <strong>
              Middle Name:
            </strong>{' '}
            {
              record.middleName
            }
          </div>

          <div>
            <strong>
              Last Name:
            </strong>{' '}
            {
              record.lastName
            }
          </div>

          <div>
            <strong>
              State:
            </strong>{' '}
            {
              record.state
            }
          </div>

          <div>
            <strong>
              Zip:
            </strong>{' '}
            {
              record.zipCode
            }
          </div>

          <div>
            <strong>
              SSN:
            </strong>{' '}
            {
              record.ssnHash
            }
          </div>

          <div>
            <strong>
              Open Date:
            </strong>{' '}
            {
              record.accountOpenDate
            }
          </div>

        </div>

        <div className="mt-6">
          <PrimaryButton
            onClick={
              handleReviewed
            }
          >
            Mark Reviewed
          </PrimaryButton>
        </div>

      </AppCard>
    </>
  )
}