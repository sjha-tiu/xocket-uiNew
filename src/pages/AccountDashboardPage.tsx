import {
  useEffect,
  useState,
} from 'react'

import {
  useParams,
} from 'react-router-dom'

import {
  PageHeader,
} from '@/components/shared/PageHeader'

import {
  EmptyState,
} from '@/components/shared/EmptyState'

import {
  KpiCard,
} from '@/components/ui/KpiCard'

import {
  getAccountDashboard,
} from '@/services/accountService'

import type {
  AccountDashboardResponse,
} from '@/types/accountDashboard'

import {
  SummaryTab,
} from './AccountTabs/SummaryTab'

import {
  BankruptcyTab,
} from './AccountTabs/BankruptcyTab'

import {
  ContactsTab,
} from './AccountTabs/ContactsTab'

import {
  TasksTab,
} from './AccountTabs/TasksTab'

import {
  TimelineTab,
} from './AccountTabs/TimelineTab'

import {
  ClaimsTab,
} from './AccountTabs/ClaimsTab'


export default function AccountDashboardPage() {
  const {
    accountId,
  } = useParams()

  const [
    loading,
    setLoading,
  ] = useState(true)

  const [
    data,
    setData,
  ] =
    useState<AccountDashboardResponse>()

  const [
    activeTab,
    setActiveTab,
  ] = useState(
    'summary',
  )

  useEffect(() => {
    loadData()
  }, [accountId])

  async function loadData() {
    try {
      setLoading(true)

      const response =
        await getAccountDashboard(
          Number(
            accountId,
          ),
        )

      setData(
        response,
      )
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <EmptyState
        title="Loading"
        description="Loading account dashboard..."
      />
    )
  }

  if (!data) {
    return (
      <EmptyState
        title="Not Found"
        description="Account not found."
      />
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Account ${data.account.accountNumber}`}
        description={`Account ID: ${data.account.id}`}
      />

      <section
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-4
          gap-4
        "
      >
        <KpiCard
          title="Contacts"
          value={
            data.contacts.length
          }
          trend="Linked Contacts"
          color="
            bg-gradient-to-r
            from-blue-500
            to-cyan-500
          "
        />

        <KpiCard
          title="Tasks"
          value={
            data.tasks.length
          }
          trend="Account Tasks"
          color="
            bg-gradient-to-r
            from-orange-500
            to-amber-500
          "
        />

        <KpiCard
          title="Claims"
          value={
            data.claims.length
          }
          trend="Proof of Claims"
          color="
            bg-gradient-to-r
            from-purple-500
            to-indigo-500
          "
        />

        <KpiCard
          title="Timeline"
          value={
            data.timeline.length
          }
          trend="Events"
          color="
            bg-gradient-to-r
            from-green-500
            to-emerald-500
          "
        />
      </section>

      <div
        className="
          flex
          gap-2
          border-b
          pb-3
        "
        style={{
          borderColor:
            'var(--border)',
        }}
      >
        {[
          'summary',
          'bankruptcy',
          'contacts',
          'tasks',
          'timeline',
          'claims',
        ].map(
          tab => (
            <button
              key={tab}
              onClick={() =>
                setActiveTab(
                  tab,
                )
              }
              className={`
                px-4
                py-2
                rounded-xl
                transition-all
                ${
                  activeTab ===
                  tab
                    ? 'bg-blue-600 text-white'
                    : ''
                }
              `}
              style={
                activeTab !==
                tab
                  ? {
                      color:
                        'var(--text)',
                    }
                  : undefined
              }
            >
              {tab
                .charAt(0)
                .toUpperCase() +
                tab.slice(1)}
            </button>
          ),
        )}
      </div>

      {activeTab ===
        'summary' && (
        <SummaryTab
          data={data}
        />
      )}

      {activeTab ===
        'bankruptcy' && (
        <BankruptcyTab
          bankruptcy={
            data.bankruptcy
          }
        />
      )}

        {
        activeTab ===
            'contacts' && (
            <ContactsTab
            contacts={
                data.contacts
            }
            />
        )
        }

        {
        activeTab ===
            'tasks' && (
            <TasksTab
            tasks={
                data.tasks
            }
            />
        )
        }

        {
        activeTab ===
            'timeline' && (
            <TimelineTab
            timeline={
                data.timeline
            }
            />
        )
        }

        {
        activeTab ===
            'claims' && (
            <ClaimsTab
            claims={
                data.claims
            }
            />
        )
        }

      
    </div>
  )
}