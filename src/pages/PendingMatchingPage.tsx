import {
  useEffect,
  useState,
} from 'react'

import {
  useNavigate,
} from 'react-router-dom'

import {
  AppTable,
} from '@/components/shared/AppTable'

import {
  PageHeader,
} from '@/components/shared/PageHeader'

import {
  Pagination,
} from '@/components/shared/Pagination'

import {
  TableActions,
} from '@/components/shared/TableActions'

import {
  getAllPendingReviews,
} from '@/services/queueService'

import type {
  PendingReviewItem,
} from '@/types/pendingReview'

export default function PendingReviewPage() {
  const navigate =
    useNavigate()

  const [records,
    setRecords] =
    useState<
      PendingReviewItem[]
    >([])

  const [page,
    setPage] =
    useState(1)

  const [totalCount,
    setTotalCount] =
    useState(0)

  const [loading,
    setLoading] =
    useState(false)

  useEffect(() => {
    load()
  }, [page])

  async function load() {
    try {
      setLoading(true)

      const response =
        await getAllPendingReviews(
          {
            page,
            pageSize: 20,
          },
        )

      setRecords(
        response.items,
      )

      setTotalCount(
        response.totalCount,
      )
    }
    finally {
      setLoading(false)
    }
  }

  const columns = [
    {
      key:
        'accountNumber',
      title:
        'Account',
    },

    {
      key:
        'firstName',
      title:
        'Debtor',

      render: (
        _: unknown,
        row:
          PendingReviewItem,
      ) =>
        `${row.firstName ?? ''} ${row.lastName ?? ''}`,
    },

    {
      key:
        'ssnHash',
      title: 'SSN',
    },

    {
      key:
        'bankruptcyCaseNumber',
      title:
        'Case #',
    },

    {
      key:
        'matchType',
      title:
        'Match',
    },

    {
      key:
        'matchScore',
      title:
        'Score',

      render: (
        value:
          number,
      ) =>
        `${value}%`,
    },

    {
      key:
        'reviewStatus',
      title:
        'Review',
    },
{
      key:
        'matchGroupId',
      title:
        'matchGroupId',
    },
    {
      key:
        'scrubResultId',
      title:
        'Actions',

      render: (
        _:
          unknown,
        row:
          PendingReviewItem,
      ) => (
        <TableActions
          onView={() => {
            if (
              row.matchStatus ===
              'MultipleMatches'
            ) {
              navigate(
                `/matching/multiple/${row.matchGroupId}`,
              )
            } else {
              navigate(
                `/matching/no-match/${row.scrubResultId}`,
              )
            }
          }}
        />
      ),
    },
  ]

  return (
    <>
      <PageHeader
        title="Pending Reviews"
        description="Records awaiting review"
      />

      <AppTable
        columns={columns}
        data={records}
        loading={
          loading
        }
      />

      <Pagination
        page={page}
        totalPages={Math.max(
          1,
          Math.ceil(
            totalCount /
              20,
          ),
        )}
        onChange={
          setPage
        }
      />
    </>
  )
}