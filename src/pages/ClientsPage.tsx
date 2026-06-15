import {
  useEffect,
  useMemo,
  useState,
} from 'react'

import { Plus } from 'lucide-react'

import {
  useNavigate,
} from 'react-router-dom'

import { PageHeader } from '@/components/shared/PageHeader'
import { AppTable } from '@/components/shared/AppTable'
import { Pagination } from '@/components/shared/Pagination'
import { TableActions } from '@/components/shared/TableActions'
import { TableToolbar } from '@/components/shared/TableToolbar'

import { PrimaryButton } from '@/components/ui/PrimaryButton'
import { StatusBadge } from '@/components/ui/StatusBadge'

import { getClients } from '@/services/clientService'

import type { Client } from '@/types/client'
import type { TableColumn } from '@/types/table'

export default function ClientsPage() {
  const navigate =
    useNavigate()

  const [clients, setClients] =
    useState<Client[]>([])

  const [loading, setLoading] =
    useState(false)

  const [search, setSearch] =
    useState('')

  const [page, setPage] =
    useState(1)

  const [totalCount, setTotalCount] =
    useState(0)

  const pageSize = 20

  useEffect(() => {
    loadClients()
  }, [page])

  async function loadClients() {
    try {
      setLoading(true)

      const result =
        await getClients(
          page,
          pageSize,
        )

      setClients(
        result.items,
      )

      setTotalCount(
        result.totalCount,
      )
    } finally {
      setLoading(false)
    }
  }

  const filteredClients =
    useMemo(() => {
      if (!search.trim())
        return clients

      return clients.filter(
        (x) =>
          x.clientName
            .toLowerCase()
            .includes(
              search.toLowerCase(),
            ),
      )
    }, [
      clients,
      search,
    ])

  const columns: TableColumn<Client>[] =
    [
      {
        key: 'id',
        title: 'Id',
      },

      {
        key: 'clientCode',
        title: 'Code',
        sortable: true,
      },

      {
        key: 'clientName',
        title: 'Client Name',
        sortable: true,
      },

      {
        key: 'isActive',
        title: 'Status',

        render: (
          value,
        ) => (
          <StatusBadge
            status={
              value
                ? 'success'
                : 'danger'
            }
            text={
              value
                ? 'Active'
                : 'Inactive'
            }
          />
        ),
      },

      {
        key: 'id',
        title: 'Actions',

        render: (
          _,
          row,
        ) => (
          <TableActions
            onView={() =>
              navigate(
                `/clients/${row.id}`,
              )
            }
          />
        ),
      },
    ]

  return (
    <>
      <PageHeader
        title="Clients"
        description="Manage clients."
        actions={
          <PrimaryButton>
            <Plus size={18} />
            New Client
          </PrimaryButton>
        }
      />

      <TableToolbar
        search={search}
        onSearch={setSearch}
      />

      <AppTable
        columns={columns}
        data={filteredClients}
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
        onChange={setPage}
      />
    </>
  )
}