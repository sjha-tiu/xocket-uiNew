import {
  AppTable,
} from '@/components/shared/AppTable'

import {
  StatusBadge,
} from '@/components/ui/StatusBadge'

import type {
  TableColumn,
} from '@/types/table'

import type {
  ContactResponse,
} from '@/types/accountDashboard'

interface Props {
  contacts: ContactResponse[]
}

export function ContactsTab({
  contacts,
}: Props) {
  const columns:
    TableColumn<ContactResponse>[] =
    [
      {
        key: 'id',
        title: 'Id',
      },

      {
        key: 'name',
        title: 'Name',

        render: (_, row) =>
          [
            row.firstName,
            row.lastName,
          ]
            .filter(Boolean)
            .join(' '),
      },

      {
        key: 'email',
        title: 'Email',

        render: value =>
          value ?? '-',
      },

      {
        key: 'phone',
        title: 'Phone',

        render: value =>
          value ?? '-',
      },

      {
        key: 'contactType',
        title: 'Type',

        render: value =>
          value ?? '-',
      },

      {
        key: 'isPrimary',
        title: 'Primary',

        render: value => (
          <StatusBadge
            status={
              value
                ? 'success'
                : 'default'
            }
            text={
              value
                ? 'Yes'
                : 'No'
            }
          />
        ),
      },
    ]

  return (
    <AppTable
      columns={columns}
      data={contacts}
      loading={false}
      emptyMessage="No contacts found."
    />
  )
}