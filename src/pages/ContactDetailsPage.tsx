import {
  useEffect,
  useState,
} from 'react'

import {
  ArrowLeft,
} from 'lucide-react'

import {
  useNavigate,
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
  StatusBadge,
} from '@/components/ui/StatusBadge'

import {
  getContact,
} from '@/services/contactService'

import type {
  Contact,
} from '@/types/contact'

export default function ContactDetailsPage() {
  const navigate =
    useNavigate()

  const { id } =
    useParams()

  const [contact, setContact] =
    useState<Contact | null>(
      null,
    )

  const [loading, setLoading] =
    useState(true)

  useEffect(() => {
    if (id) {
      loadContact(
        Number(id),
      )
    }
  }, [id])

  async function loadContact(
    contactId: number,
  ) {
    try {
      setLoading(true)

      const result =
        await getContact(
          contactId,
        )

      setContact(result)
    } catch (error) {
      console.error(
        'Failed to load contact',
        error,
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

  if (!contact) {
    return (
      <div>
        Contact not found.
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title={`${contact.firstName} ${contact.lastName}`}
        description="Contact Details"
        actions={
          <PrimaryButton
            onClick={() =>
              navigate(
                '/contacts',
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

      <div className="space-y-6">

        <AppCard>
          <div className="mb-6">
            <h3 className="text-lg font-semibold">
              General Information
            </h3>
          </div>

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
              label="Id"
              value={contact.id}
            />

            <Field
              label="First Name"
              value={
                contact.firstName
              }
            />

            <Field
              label="Last Name"
              value={
                contact.lastName
              }
            />

            <Field
              label="Company"
              value={
                contact.companyName
              }
            />

            <Field
              label="Email"
              value={
                contact.email
              }
            />

            <Field
              label="Phone"
              value={
                contact.phone
              }
            />

            <Field
              label="Status"
              value={
                <StatusBadge
                  status={
                    contact.isActive
                      ? 'success'
                      : 'default'
                  }
                  text={
                    contact.isActive
                      ? 'Active'
                      : 'Inactive'
                  }
                />
              }
            />
          </div>
        </AppCard>

        <AppCard>
          <div className="mb-6">
            <h3 className="text-lg font-semibold">
              Address Information
            </h3>
          </div>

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
              label="Address"
              value={
                contact.address1
              }
            />

            <Field
              label="City"
              value={
                contact.city
              }
            />

            <Field
              label="State"
              value={
                contact.state
              }
            />

            <Field
              label="Zip Code"
              value={
                contact.zipCode
              }
            />
          </div>
        </AppCard>

      </div>
    </>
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
    <div className="space-y-1">
      <div
        className="
          text-sm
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
          font-medium
          break-words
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