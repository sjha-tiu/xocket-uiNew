import {
  AppCard,
} from '@/components/ui/AppCard'

import type {
  AccountDashboardResponse,
} from '@/types/accountDashboard'

interface Props {
  data: AccountDashboardResponse
}

export function SummaryTab({
  data,
}: Props) {
  return (
    <div className="space-y-6">
      <AppCard title="Account Information">
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-4
            gap-6
          "
        >
          <Field
            label="Account Id"
            value={
              data.account.id
            }
          />

          <Field
            label="Account Number"
            value={
              data.account
                .accountNumber
            }
          />

          <Field
            label="Status"
            value={
              data.account.status
            }
          />

          <Field
            label="Current Balance"
            value={
              data.account
                .currentBalance
                  ?.toLocaleString()
            }
          />

          <Field
            label="Active BKID"
            value={
              data.account
                .activeBankruptcyCaseId
            }
          />
        </div>
      </AppCard>

      <AppCard title="Summary">
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-4
            gap-6
          "
        >
          <Field
            label="Contacts"
            value={
              data.contacts
                .length
            }
          />

          <Field
            label="Tasks"
            value={
              data.tasks
                .length
            }
          />

          <Field
            label="Timeline Events"
            value={
              data.timeline
                .length
            }
          />

          <Field
            label="Claims"
            value={
              data.claims
                .length
            }
          />
        </div>
      </AppCard>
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
          text-lg
          font-semibold
        "
        style={{
          color:
            'var(--text)',
        }}
      >
        {value ?? '-'}
      </div>
    </div>
  )
}