import {
  AppCard,
} from '@/components/ui/AppCard'

import type {
  BankruptcySummaryResponse,
} from '@/types/accountDashboard'

interface Props {
  bankruptcy?: BankruptcySummaryResponse
}

export function BankruptcyTab({
  bankruptcy,
}: Props) {
  if (!bankruptcy) {
    return (
      <AppCard title="Bankruptcy">
        <div
          className="
            py-12
            text-center
          "
          style={{
            color:
              'var(--text-muted)',
          }}
        >
          No active bankruptcy found.
        </div>
      </AppCard>
    )
  }

  return (
    <div className="space-y-6">

      <AppCard title="Bankruptcy Information">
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
            label="BKID"
            value={
              bankruptcy.bkid
            }
          />

          <Field
            label="Case Number"
            value={
              bankruptcy.bankruptcyCaseNumber
            }
          />

          <Field
            label="Status"
            value={
              bankruptcy.bankruptcyCaseStatus
            }
          />

          <Field
            label="Chapter"
            value={
              bankruptcy.chapter
            }
          />

          <Field
            label="Filing Date"
            value={
              bankruptcy.filingDate
            }
          />
        </div>
      </AppCard>

      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-2
          gap-6
        "
      >
        <AppCard title="Debtor">
          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-6
            "
          >
            <Field
              label="Full Name"
              value={
                bankruptcy
                  .debtor
                  ?.fullName
              }
            />

            <Field
              label="First Name"
              value={
                bankruptcy
                  .debtor
                  ?.firstName
              }
            />

            <Field
              label="Middle Name"
              value={
                bankruptcy
                  .debtor
                  ?.middleName
              }
            />

            <Field
              label="Last Name"
              value={
                bankruptcy
                  .debtor
                  ?.lastName
              }
            />

            <Field
              label="SSN"
              value={
                bankruptcy
                  .debtor
                  ?.ssn
              }
            />

            <Field
              label="Last 4 SSN"
              value={
                bankruptcy
                  .debtor
                  ?.last4SSN
              }
            />
          </div>
        </AppCard>

        <AppCard title="Address">
          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-6
            "
          >
            <Field
              label="Street 1"
              value={
                bankruptcy
                  .debtor
                  ?.address
                  ?.street1
              }
            />

            <Field
              label="Street 2"
              value={
                bankruptcy
                  .debtor
                  ?.address
                  ?.street2
              }
            />

            <Field
              label="City"
              value={
                bankruptcy
                  .debtor
                  ?.address
                  ?.city
              }
            />

            <Field
              label="State"
              value={
                bankruptcy
                  .debtor
                  ?.address
                  ?.state
              }
            />

            <Field
              label="Zip"
              value={
                bankruptcy
                  .debtor
                  ?.address
                  ?.zip
              }
            />
          </div>
        </AppCard>
      </div>

      <AppCard title="Court">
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
            label="Court"
            value={
              bankruptcy
                .court?.name
            }
          />

          <Field
            label="Short Name"
            value={
              bankruptcy
                .court
                ?.shortName
            }
          />

          <Field
            label="City"
            value={
              bankruptcy
                .court?.city
            }
          />

          <Field
            label="State"
            value={
              bankruptcy
                .court?.state
            }
          />

          <Field
            label="Phone"
            value={
              bankruptcy
                .court?.phone
            }
          />

          <Field
            label="Address"
            value={
              bankruptcy
                .court
                ?.address
            }
          />
        </div>
      </AppCard>

      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-2
          gap-6
        "
      >
        <AppCard title="Attorney">
          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-6
            "
          >
            <Field
              label="Name"
              value={
                bankruptcy
                  .attorney
                  ?.name
              }
            />

            <Field
              label="Firm"
              value={
                bankruptcy
                  .attorney
                  ?.firm
              }
            />

            <Field
              label="Phone"
              value={
                bankruptcy
                  .attorney
                  ?.phone
              }
            />

            <Field
              label="Address"
              value={
                bankruptcy
                  .attorney
                  ?.address
              }
            />
          </div>
        </AppCard>

        <AppCard title="Trustee">
          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-6
            "
          >
            <Field
              label="Name"
              value={
                bankruptcy
                  .trustee
                  ?.name
              }
            />

            <Field
              label="Phone"
              value={
                bankruptcy
                  .trustee
                  ?.phone
              }
            />

            <Field
              label="Address"
              value={
                bankruptcy
                  .trustee
                  ?.address
              }
            />
          </div>
        </AppCard>
      </div>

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
          wordBreak:
            'break-word',
        }}
      >
        {value ?? '-'}
      </div>
    </div>
  )
}