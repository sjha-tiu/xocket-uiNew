import {
  useEffect,
  useMemo,
  useState,
} from 'react'

import {
  useNavigate,
} from 'react-router-dom'

import {
  PageHeader,
} from '@/components/shared/PageHeader'

import {
  AppTable,
} from '@/components/shared/AppTable'

import {
  TableToolbar,
} from '@/components/shared/TableToolbar'

import {
  Pagination,
} from '@/components/shared/Pagination'

import {
  TableActions,
} from '@/components/shared/TableActions'

import {
  getNoMatchQueue,
} from '@/services/queueService'

import type {
  TableColumn,
} from '@/types/table'
import type { 
  NoMatchQueueItem,
} from '@/types/nomatch'

export default function NoMatchPage() {
  const navigate =
    useNavigate()

 const [records, setRecords] =
  useState<NoMatchQueueItem[]>([])

  const [loading, setLoading] =
    useState(false)

  const [search, setSearch] =
    useState('')

  const [page, setPage] =
    useState(1)

  const [totalCount,
    setTotalCount] =
    useState(0)

  const pageSize = 20

  useEffect(() => {
    loadData()
  }, [page])

  async function loadData() {
    try {
      setLoading(true)

      const response =
        await getNoMatchQueue({
          page,
          pageSize,
        }
        )

      setRecords(
        response.items,
      )

      setTotalCount(
        response.totalCount,
      )
    } finally {
      setLoading(false)
    }
  }

  const filtered =
    useMemo(() => {
      if (!search.trim())
        return records

      return records.filter(
        (x) =>
          x.accountNumber
            ?.toLowerCase()
            .includes(
              search.toLowerCase(),
            ),
      )
    }, [
      records,
      search,
    ])

  const columns: TableColumn<NoMatchQueueItem>[] =
    [
      {
        key: 'scrubResultId',
        title: 'Id',
      },

      {
        key: 'accountNumber',
        title:
          'Account Number',
      },

      {
        key: 'matchStatus',
        title: 'Status',
      },

      {
        key: 'reportedOnUtc',
        title:
          'Reported On',

        render: (
          value,
        ) =>
          new Date(
            String(value),
          ).toLocaleString(),
      },

      {
        key: 'scrubResultId',
        title: 'Actions', 
        render: (_, row) => {
          console.log(row)

          return (
            <TableActions
              onView={() =>
                navigate(
                  `/matching/no-match/${row.scrubResultId}`,
                )
              }
            />
          )
        }
      },
    ]

  return (
    <>
      <PageHeader
        title="No Match Queue"
        description="Accounts that could not be matched."
      />

      <TableToolbar
        search={search}
        onSearch={
          setSearch
        }
      />

      <AppTable
        columns={columns}
        data={filtered}
        loading={loading}
      />

      <Pagination
        page={page}
        totalPages={Math.max(
          1,
          Math.ceil(
            totalCount /
              pageSize,
          ),
        )}
        onChange={
          setPage
        }
      />
    </>
  )
}