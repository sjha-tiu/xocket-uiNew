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
  TimelineEventResponse,
} from '@/types/accountDashboard'

interface Props {
  timeline: TimelineEventResponse[]
}

export function TimelineTab({
  timeline,
}: Props) {
  const sortedTimeline =
    [...timeline].sort(
      (a, b) =>
        new Date(
          b.eventDateUtc,
        ).getTime() -
        new Date(
          a.eventDateUtc,
        ).getTime(),
    )

  const columns:
    TableColumn<TimelineEventResponse>[] =
    [
      {
        key: 'eventDateUtc',
        title: 'Event Date',

        render: value =>
          value
            ? new Date(
                value,
              ).toLocaleDateString()
            : '-',
      },

      {
        key: 'eventType',
        title: 'Type',
      },

      {
        key: 'eventName',
        title: 'Event',
      },

      {
        key: 'title',
        title: 'Title',

        render: value => (
          <div
            className="
              font-medium
            "
          >
            {value}
          </div>
        ),
      },

      {
        key: 'status',
        title: 'Status',

        render: value => {
          if (!value)
            return '-'

          const status =
            String(value)
              .toLowerCase()

          return (
            <StatusBadge
              status={
                status ===
                  'completed'
                  ? 'success'
                  : status ===
                      'open'
                    ? 'warning'
                    : 'default'
              }
              text={String(
                value,
              )}
            />
          )
        },
      },

      {
        key: 'dueDateUtc',
        title: 'Due Date',

        render: value =>
          value
            ? new Date(
                value,
              ).toLocaleDateString()
            : '-',
      },

      {
        key:
          'completedDate',
        title:
          'Completed',

        render: value =>
          value
            ? new Date(
                value,
              ).toLocaleDateString()
            : '-',
      },

      {
        key:
          'description',
        title:
          'Description',

        render: value => (
          <div
            className="
              max-w-[300px]
              truncate
            "
            title={
              value ??
              ''
            }
          >
            {value ??
              '-'}
          </div>
        ),
      },
    ]

  return (
    <AppTable
      columns={
        columns
      }
      data={
        sortedTimeline
      }
      loading={
        false
      }
      emptyMessage="No timeline events found."
    />
  )
}