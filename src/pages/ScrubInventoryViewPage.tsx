// src/pages/scrubbing/ScrubInventoryViewPage.tsx

import {
  useEffect,
  useState,
} from 'react'

import {
  useNavigate,
  useParams,
} from 'react-router-dom'

import {
  Eye,
  ArrowLeft,
} from 'lucide-react'

import {
  PageHeader,
} from '@/components/shared/PageHeader'

import {
  AppTable,
} from '@/components/shared/AppTable'

import {
  AppCard,
} from '@/components/ui/AppCard'

import {
  PrimaryButton,
} from '@/components/ui/PrimaryButton'

import {
  StatusBadge,
} from '@/components/ui/StatusBadge'

import {
  KpiCard,
} from '@/components/ui/KpiCard'

import type {
  TableColumn,
} from '@/types/table'

import {
  getInventoryView,
  
} from  '@/services/scrub'

import { 
  type ScrubInventoryViewResponse,
  type ScrubRecordResponse,
} from '@/types/scrub'

export default function ScrubInventoryViewPage() {
  const navigate =
    useNavigate()

  const {
    inventoryId,
  } = useParams()

  const [
    loading,
    setLoading,
  ] = useState(true)

  const [
    data,
    setData,
  ] =
    useState<ScrubInventoryViewResponse>()

  const [
    selectedJson,
    setSelectedJson,
  ] = useState<string>()

  useEffect(() => {
    if (
      inventoryId
    ) {
      loadData(
        Number(
          inventoryId,
        ),
      )
    }
  }, [inventoryId])

  async function loadData(
    id: number,
  ) {
    try {
      setLoading(true)

      const result =
        await getInventoryView(
          id,
        )

      setData(
        result,
      )
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div>
        Loading...
      </div>
    )
  }

  if (!data) {
    return (
      <div>
        Inventory not found.
      </div>
    )
  }

  const columns:
    TableColumn<ScrubRecordResponse>[] =
    [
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
          _,
          row,
        ) =>
          [
            row.firstName,
            row.middleName,
            row.lastName,
          ]
            .filter(Boolean)
            .join(' '),
      },

      {
        key:
          'ssnHash',
        title:
          'SSN',
      },

      {
        key:
          'state',
        title:
          'State',
      },

      {
        key:
          'matchScore',
        title:
          'Score',

        render: value =>
          value ??
          '-',
      },

      {
        key:
          'matchStatus',
        title:
          'Match',

        render: value => {
          const status =
            String(
              value,
            )

          return (
            <StatusBadge
              status={
                status ===
                'AutoMatched'
                  ? 'success'
                  : status ===
                      'NoMatch'
                    ? 'danger'
                    : 'warning'
              }
              text={
                status
              }
            />
          )
        },
      },

      {
        key:
          'reviewStatus',
        title:
          'Review',

        render: value => (
          <StatusBadge
            status={
              value ===
              'Accepted'
                ? 'success'
                : value ===
                    'Rejected'
                  ? 'danger'
                  : 'warning'
            }
            text={String(
              value ??
                'Pending',
            )}
          />
        ),
      },

      {
        key:
          'bankruptcyCaseNumber',
        title:
          'BK Case',

        render: value =>
          value ??
          '-',
      },

      {
        key:
          'inventoryRecordId',
        title:
          'Actions',

        render: (
          _,
          row,
        ) => (
          <div className="flex gap-2">
            <PrimaryButton
              size="sm"
              onClick={() =>
                setSelectedJson(
                  row.rawDataJson,
                )
              }
            >
              <Eye
                size={
                  16
                }
              />
              JSON
            </PrimaryButton>
          </div>
        ),
      },
    ]

  return (
    <div className="space-y-6">
      <PageHeader
        title={
          data.name
        }
        description={`Inventory #${data.inventoryId}`}
        actions={
          <PrimaryButton
            onClick={() =>
              navigate(
                '/scrubbing',
              )
            }
          >
            <ArrowLeft
              size={18}
            />
            Back
          </PrimaryButton>
        }
      />

      <section
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-6
          gap-4
        "
      >
        <KpiCard
          title="Records"
          value={String(
            data.totalRecords,
          )}
          trend="Inventory Records"
          color="
            bg-gradient-to-r
            from-blue-500
            to-cyan-500
          "
        />

        <KpiCard
          title="Auto Match"
          value={String(
            data.autoMatches,
          )}
          trend="Matched"
          color="
            bg-gradient-to-r
            from-green-500
            to-emerald-500
          "
        />

        <KpiCard
          title="Multiple"
          value={String(
            data.multipleMatches,
          )}
          trend="Needs Review"
          color="
            bg-gradient-to-r
            from-orange-500
            to-amber-500
          "
        />

        <KpiCard
          title="No Match"
          value={String(
            data.noMatches,
          )}
          trend="Unmatched"
          color="
            bg-gradient-to-r
            from-red-500
            to-rose-500
          "
        />
        <KpiCard
          title="No Match Resolves"
          value={String(
            data.noMatchesResolved,
          )}
          trend="Unmatched"
          color="
            bg-gradient-to-r
            from-red-500
            to-rose-500
          "
        />
        <KpiCard
          title="Pending"
          value={String(
            data.pendingReviews,
          )}
          trend="Review Queue"
          color="
            bg-gradient-to-r
            from-purple-500
            to-indigo-500
          "
        />
      </section>

      <AppCard>
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-4
            gap-6
          "
        >
          <Field
            label="Status"
            value={
              data.status
            }
          />

          <Field
            label="Uploaded"
            value={new Date(
              data.uploadedOnUtc,
            ).toLocaleString()}
          />

          <Field
            label="Last Run"
            value={
              data.lastRunOnUtc
                ? new Date(
                    data.lastRunOnUtc,
                  ).toLocaleString()
                : '-'
            }
          />

          <Field
            label="Inventory Id"
            value={
              data.inventoryId
            }
          />
        </div>
      </AppCard>

      <AppTable
        title="Inventory Records"
        columns={
          columns
        }
        data={
          data.records
        }
        loading={
          loading
        }
      />

      {selectedJson && (
        <AppCard>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              Raw JSON
            </h3>

            <PrimaryButton
              size="sm"
              onClick={() =>
                setSelectedJson(
                  undefined,
                )
              }
            >
              Close
            </PrimaryButton>
          </div>

          <pre
            className="
              overflow-auto
              max-h-[600px]
              rounded-lg
              p-4
              text-sm
            "
            style={{
              background:
                'var(--surface-secondary)',
            }}
          >
            {formatJson(
              selectedJson,
            )}
          </pre>
        </AppCard>
      )}
    </div>
  )
}

interface FieldProps {
  label: string
  value?: React.ReactNode
}

function Field({
  label,
  value,
}: FieldProps) {
  return (
    <div>
      <div
        className="
          text-sm
          mb-1
        "
        style={{
          color:
            'var(--text-muted)',
        }}
      >
        {label}
      </div>

      <div
        className="
          font-semibold
        "
        style={{
          color:
            'var(--text)',
        }}
      >
        {value ??
          '-'}
      </div>
    </div>
  )
}

function formatJson(
  json?: string,
) {
  if (!json)
    return ''

  try {
    return JSON.stringify(
      JSON.parse(
        json,
      ),
      null,
      2,
    )
  } catch {
    return json
  }
}