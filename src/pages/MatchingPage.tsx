import {
  useEffect,
  useMemo,
  useState,
} from 'react'

import { useNavigate } from 'react-router-dom'

import { PageHeader } from '@/components/shared/PageHeader'
import { TableToolbar } from '@/components/shared/TableToolbar'
import { Pagination } from '@/components/shared/Pagination'
import { AppTable } from '@/components/shared/AppTable'
import { TableActions } from '@/components/shared/TableActions'

import {
  getMultipleMatchQueue,
} from '@/services/queueService'

import type {
  TableColumn,
} from '@/types/table'

interface MultipleMatchGroup {
  matchGroupId: string
  inventoryRecordId: number
  accountNumber: string
  candidateCount: number
  reportedOnUtc: string
}

export default function MatchingPage() {
  const navigate =
    useNavigate()

  const [search, setSearch] =
    useState('')

  const [page, setPage] =
    useState(1)

  const [pageSize] =
    useState(20)

  const [totalCount,
    setTotalCount] =
    useState(0)

  const [loading,
    setLoading] =
    useState(false)

  const [rows,
    setRows] =
    useState<
      MultipleMatchGroup[]
    >([])

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)

        const response =
          await getMultipleMatchQueue({
              page: page,
              pageSize: pageSize,
            }
          )

        setRows(
          response.items,
        )

        setTotalCount(
          response.totalCount,
        )
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [page, pageSize])

  const filtered =
    useMemo(
      () =>
        rows.filter(
          (x) =>
            x.accountNumber
              .toLowerCase()
              .includes(
                search.toLowerCase(),
              ),
        ),
      [rows, search],
    )

  const columns:
    TableColumn<
      MultipleMatchGroup
    >[] = [
    {
      key:
        'accountNumber',
      title:
        'Account Number',
    },
    {
      key:
        'candidateCount',
      title:
        'Candidates',
    },
    {
      key:
        'reportedOnUtc',
      title:
        'Reported',
      render: (
        value,
      ) =>
        new Date(
          String(
            value,
          ),
        ).toLocaleDateString(),
    },
    {
      key:
        'matchGroupId',
      title:
        'Actions',
      render: (
        value,
      ) => (
        <TableActions
          onView={() =>
            navigate(
              `/matching/multiple/${value}`,
            )
          }
        />
      ),
    },
  ]

  return (
    <>
      <PageHeader
        title="Multiple Match Queue"
        description="Review accounts with multiple bankruptcy candidates."
      />

      <TableToolbar
        search={search}
        onSearch={
          setSearch
        }
      />

      <AppTable
        columns={
          columns
        }
        data={
          filtered
        }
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