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
  TaskResponse,
} from '@/types/accountDashboard'

interface Props {
  tasks: TaskResponse[]
}

export function TasksTab({
  tasks,
}: Props) {
  const columns:
    TableColumn<TaskResponse>[] =
    [
      {
        key: 'id',
        title: 'Id',
      },

      {
        key: 'taskType',
        title: 'Task Type',
      },

      {
        key: 'status',
        title: 'Status',

        render: value => {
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
        key: 'dueDate',
        title: 'Due Date',

        render: value =>
          value ?? '-',
      },

      {
        key:
          'assignedContactId',
        title:
          'Assigned Contact',

        render: value =>
          value ?? '-',
      },

      {
        key: 'notes',
        title: 'Notes',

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

      {
        key:
          'completedOnUtc',
        title:
          'Completed',

        render: value =>
          value
            ? new Date(
                value,
              ).toLocaleDateString()
            : '-',
      },
    ]

  return (
    <AppTable
      columns={
        columns
      }
      data={tasks}
      loading={
        false
      }
      emptyMessage="No tasks found."
    />
  )
}