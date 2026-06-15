// src/pages/accounts/AccountsPage.tsx

import {
  useState,
} from 'react'

import {
  useNavigate,
} from 'react-router-dom'

import {
  Search,
} from 'lucide-react'

import {
  searchAccounts,
} from '@/services/accountService'

import type {
  AccountSearchResponse,
} from '@/types/account'

import {
  ACCOUNT_SEARCH_TYPES,
} from '@/constants/accountSearchTypes'

import {
  PageHeader,
} from '@/components/shared/PageHeader'

import {
  AppTable,
} from '@/components/shared/AppTable'

import {
  Pagination,
} from '@/components/shared/Pagination'

import {
  TableActions,
} from '@/components/shared/TableActions'

import {
  PrimaryButton,
} from '@/components/ui/PrimaryButton'

import {
  AppCard,
} from '@/components/ui/AppCard'

import {
  StatusBadge,
} from '@/components/ui/StatusBadge'

import type {
  TableColumn,
} from '@/types/table'

export default function AccountsPage() {
  const navigate =
    useNavigate()

  const [
    searchType,
    setSearchType,
  ] = useState(
    'AccountNumber',
  )

  const [
    searchValue,
    setSearchValue,
  ] = useState('')

  const [
    loading,
    setLoading,
  ] = useState(false)

  const [
    accounts,
    setAccounts,
  ] = useState<
    AccountSearchResponse[]
  >([])

  const [
    page,
    setPage,
  ] = useState(1)

  const [
    totalCount,
    setTotalCount,
  ] = useState(0)

  const pageSize = 20

  async function handleSearch(
    pageNumber = 1,
  ) {
    if (
      !searchValue.trim()
    ) {
      return
    }

    try {
      setLoading(true)

      const response =
        await searchAccounts(
          searchType,
          searchValue,
          pageNumber,
          pageSize,
        )

      setAccounts(
        response.items,
      )

      setTotalCount(
        response.totalCount,
      )

      setPage(
        pageNumber,
      )
    } finally {
      setLoading(false)
    }
  }

  const columns:
    TableColumn<AccountSearchResponse>[] =
    [
      {
        key: 'id',
        title: 'Id',
      },

      {
        key:
          'accountNumber',
        title:
          'Account Number',
      },

      {
        key:
          'debtorName',
        title: 'Debtor',

        render: value =>
          value ?? '-',
      },

      {
        key:
          'bankruptcyCaseNumber',
        title:
          'BK Case',

        render: value =>
          value ?? '-',
      },

      {
        key: 'state',
        title: 'State',

        render: value =>
          value ?? '-',
      },

      {
        key:
          'activeBankruptcyCaseId',
        title: 'BKID',

        render: value =>
          value ?? '-',
      },

      {
        key: 'status',
        title: 'Status',

        render: value => (
          <StatusBadge
            status={
              value ===
              'Active'
                ? 'success'
                : 'default'
            }
            text={String(
              value,
            )}
          />
        ),
      },

      {
        key: 'id',
        title:
          'Actions',

        render: (
          _,
          row,
        ) => (
          <TableActions
            onView={() =>
              navigate(
                `/accounts/${row.id}`,
              )
            }
          />
        ),
      },
    ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Accounts"
        description="Search and manage accounts."
      />

      <AppCard>
        <div
          className="
            grid
            grid-cols-12
            gap-4
            items-end
          "
        >
          <div className="col-span-3">
            <label
              className="
                text-sm
                mb-2
                block
              "
              style={{
                color:
                  'var(--text-muted)',
              }}
            >
              Search Type
            </label>

            <select
              value={
                searchType
              }
              onChange={e =>
                setSearchType(
                  e.target.value,
                )
              }
              className="
                w-full
                px-4
                py-2.5
                rounded-xl
                border
                bg-transparent
                outline-none
              "
              style={{
                borderColor:
                  'var(--border)',
                color:
                  'var(--text)',
              }}
            >
              {ACCOUNT_SEARCH_TYPES.map(
                x => (
                  <option
                    key={
                      x.value
                    }
                    value={
                      x.value
                    }
                  >
                    {
                      x.label
                    }
                  </option>
                ),
              )}
            </select>
          </div>

          <div className="col-span-7">
            <label
              className="
                text-sm
                mb-2
                block
              "
              style={{
                color:
                  'var(--text-muted)',
              }}
            >
              Search Value
            </label>

            <input
              value={
                searchValue
              }
              onChange={e =>
                setSearchValue(
                  e.target.value,
                )
              }
              onKeyDown={e => {
                if (
                  e.key ===
                  'Enter'
                ) {
                  handleSearch()
                }
              }}
              placeholder="Search..."
              className="
                w-full
                px-4
                py-2.5
                rounded-xl
                border
                bg-transparent
                outline-none
              "
              style={{
                borderColor:
                  'var(--border)',
                color:
                  'var(--text)',
              }}
            />
          </div>

          <div className="col-span-2">
            <PrimaryButton
              className="
                w-full
                justify-center
              "
              onClick={() =>
                handleSearch()
              }
            >
              <Search
                size={16}
              />
              Search
            </PrimaryButton>
          </div>
        </div>
      </AppCard>

      <AppTable
        columns={
          columns
        }
        data={
          accounts
        }
        loading={
          loading
        }
      />

      {totalCount >
        pageSize && (
        <Pagination
          page={page}
          totalPages={Math.ceil(
            totalCount /
              pageSize,
          )}
          onChange={
            handleSearch
          }
        />
      )}
    </div>
  )
}