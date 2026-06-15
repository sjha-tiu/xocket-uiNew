import {
  AppCard,
} from '@/components/ui/AppCard'

import {
  StatusBadge,
} from '@/components/ui/StatusBadge'

import type {
  ProofOfClaimResponse,
} from '@/types/accountDashboard'

interface Props {
  claims: ProofOfClaimResponse[]
}

export function ClaimsTab({
  claims,
}: Props) {
  if (
    claims.length === 0
  ) {
    return (
      <AppCard title="Claims">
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
          No claims found.
        </div>
      </AppCard>
    )
  }

  return (
    <div className="space-y-6">
      {claims.map(
        claim => (
          <AppCard
            key={claim.id}
            title={`Claim #${claim.id}`}
          >
            <div className="space-y-6">

              {/* Claim Information */}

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
                  label="Claim Id"
                  value={
                    claim.id
                  }
                />

                <Field
                  label="Bankruptcy Case"
                  value={
                    claim.bankruptcyCaseId
                  }
                />

                <Field
                  label="Total Amount"
                  value={
                    claim.totalClaimAmount?.toLocaleString(
                      undefined,
                      {
                        style:
                          'currency',
                        currency:
                          'USD',
                      },
                    ) ??
                    '-'
                  }
                />

                <Field
                  label="Status"
                  value={
                    <StatusBadge
                      status={
                        claim.status ===
                        'Paid'
                          ? 'success'
                          : claim.status ===
                              'Open'
                            ? 'warning'
                            : 'default'
                      }
                      text={
                        claim.status
                      }
                    />
                  }
                />

                <Field
                  label="Filed On"
                  value={
                    claim.filedOnUtc
                      ? new Date(
                          claim.filedOnUtc,
                        ).toLocaleDateString()
                      : '-'
                  }
                />
              </div>

              {/* Payments */}

              <div>
                <h4
                  className="
                    text-lg
                    font-semibold
                    mb-4
                  "
                >
                  Payments
                </h4>

                {claim.payments &&
                claim.payments
                  .length >
                  0 ? (
                  <div
                    className="
                      overflow-x-auto
                    "
                  >
                    <table
                      className="
                        w-full
                        text-sm
                      "
                    >
                      <thead>
                        <tr
                          style={{
                            borderBottom:
                              '1px solid var(--border)',
                          }}
                        >
                          <th className="text-left py-2">
                            Date
                          </th>

                          <th className="text-left py-2">
                            Amount
                          </th>

                          <th className="text-left py-2">
                            Check #
                          </th>

                          <th className="text-left py-2">
                            Reference
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {claim.payments.map(
                          payment => (
                            <tr
                              key={`${payment.proofOfClaimId}-${payment.paymentDate}`}
                              style={{
                                borderBottom:
                                  '1px solid var(--border)',
                              }}
                            >
                              <td className="py-2">
                                {new Date(
                                  payment.paymentDate,
                                ).toLocaleDateString()}
                              </td>

                              <td className="py-2">
                                {payment.amount.toLocaleString(
                                  undefined,
                                  {
                                    style:
                                      'currency',
                                    currency:
                                      'USD',
                                  },
                                )}
                              </td>

                              <td className="py-2">
                                {payment.checkNumber ??
                                  '-'}
                              </td>

                              <td className="py-2">
                                {payment.referenceNumber ??
                                  '-'}
                              </td>
                            </tr>
                          ),
                        )}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div
                    style={{
                      color:
                        'var(--text-muted)',
                    }}
                  >
                    No payments found.
                  </div>
                )}
              </div>

              {/* Documents */}

              <div>
                <h4
                  className="
                    text-lg
                    font-semibold
                    mb-4
                  "
                >
                  Documents
                </h4>

                {claim.documents &&
                claim.documents
                  .length >
                  0 ? (
                  <div
                    className="
                      flex
                      flex-wrap
                      gap-2
                    "
                  >
                    {claim.documents.map(
                      (
                        doc,
                        index,
                      ) => (
                        <div
                          key={
                            index
                          }
                          className="
                            px-3
                            py-2
                            rounded-lg
                            border
                          "
                          style={{
                            borderColor:
                              'var(--border)',
                          }}
                        >
                          {
                            doc.documentType
                          }
                        </div>
                      ),
                    )}
                  </div>
                ) : (
                  <div
                    style={{
                      color:
                        'var(--text-muted)',
                    }}
                  >
                    No documents found.
                  </div>
                )}
              </div>

            </div>
          </AppCard>
        ),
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
          wordBreak:
            'break-word',
        }}
      >
        {value ?? '-'}
      </div>
    </div>
  )
}