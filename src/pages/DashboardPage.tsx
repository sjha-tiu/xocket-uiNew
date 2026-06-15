import {
  useEffect,
  useState,
} from 'react'

import { useNavigate } from 'react-router-dom'

import { AppCard } from '@/components/ui/AppCard'
import { KpiCard } from '@/components/ui/KpiCard'

import {
  getDashboardMetrics,
} from '@/services/dashboardService'

import {
  getPendingMatchingQueue,
  getNoMatchQueue,
  getMultipleMatchQueue,
  getLegalReviewQueue,
  getPocFilingQueue,
  getFlaggedAccountsQueue,
} from '@/services/queueService'

import type {
  DashboardMetrics,
} from '@/types/dashboard'

export default function DashboardPage() {
  const navigate = useNavigate()

  const [loading, setLoading] =
    useState(true)

  const [metrics, setMetrics] =
    useState<DashboardMetrics>()

  const [
    pendingMatchingCount,
    setPendingMatchingCount,
  ] = useState(0)

  const [
    noMatchCount,
    setNoMatchCount,
  ] = useState(0)

  const [
    multipleMatchCount,
    setMultipleMatchCount,
  ] = useState(0)

  const [
    flaggedCount,
    setFlaggedCount,
  ] = useState(0)

  const [
    legalReviewCount,
    setLegalReviewCount,
  ] = useState(0)

  const [
    pocQueueCount,
    setPocQueueCount,
  ] = useState(0)

  
  useEffect(() => {
    async function load() {
      try {
        const [
          metricsResponse,
          pendingMatching,
          noMatch,
          multipleMatch,
          legalReview,
          pocQueue,
          flaggedAccounts,
        ] = await Promise.all([
          getDashboardMetrics(),
          getPendingMatchingQueue({
              page: 1,
              pageSize: 30,
            }),
          getNoMatchQueue({
              page: 1,
              pageSize: 30,
            }),
          getMultipleMatchQueue({
              page: 1,
              pageSize: 30,
            }),
          getLegalReviewQueue({
              page: 1,
              pageSize: 30,
            }),
          getPocFilingQueue({
              page: 1,
              pageSize: 30,
            }),
          getFlaggedAccountsQueue({
              page: 1,
              pageSize: 30,
            }),
        ])

        setMetrics(
          metricsResponse,
        )

        setPendingMatchingCount(
          pendingMatching.totalCount,
        )

        setNoMatchCount(
          noMatch.totalCount,
        )

        setMultipleMatchCount(
          multipleMatch.totalCount,
        )

        setLegalReviewCount(
          legalReview.totalCount,
        )

        setPocQueueCount(
          pocQueue.totalCount,
        )

        setFlaggedCount(
          flaggedAccounts.totalCount,
        )
      } catch (error) {
        console.error(
          'Failed to load dashboard',
          error,
        )
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const queues = [
    {
      name: 'Pending Matching',
      count:
        pendingMatchingCount,
      route:
        '/matching/pending',
    },

    {
      name: 'No Match',
      count:
        noMatchCount,
      route:
        '/matching/no-match',
    },

    {
      name: 'Multiple Match',
      count:
        multipleMatchCount,
      route:
        '/matching/multiple',
    },

    {
      name:
        'Flagged Accounts',
      count:
        flaggedCount,
      route:
        '/tasks/flagged',
    },

    {
      name:
        'Legal Review',
      count:
        legalReviewCount,
      route:
        '/tasks/legal-review',
    },

    {
      name:
        'POC Filing',
      count:
        pocQueueCount,
      route:
        '/tasks/poc-filing',
    },
  ]

  const quickActions = [
    {
      title: 'Accounts',
      route: '/accounts',
    },
    {
      title: 'Matching',
      route:
        '/matching/pending',
    },
    {
      title: 'Imports',
      route: '/imports',
    },
    {
      title: 'Scrubbing',
      route: '/scrubbing',
    },
    {
      title:
        'Administration',
      route: '/clients',
    },
  ]

  return (
    <div className="space-y-6">
      <section
  className="
   grid
    grid-cols-2
    md:grid-cols-4
    xl:grid-cols-8
    gap-2
  "
>
  {/* Matching */}

  <KpiCard
    title="Auto Matched"
    value={String(metrics?.autoMatchs ?? 0)}
    trend="Auto processed"
    color="bg-gradient-to-r from-green-500 to-emerald-500"
  />

  <KpiCard
    title="Pending Reviews"
    value={String(metrics?.pendingReviews ?? 0)}
    trend="Needs review"
    color="bg-gradient-to-r from-amber-500 to-orange-500"
  />

  <KpiCard
    title="Accepted Reviews"
    value={String(metrics?.acceptedReviews ?? 0)}
    trend="Approved"
    color="bg-gradient-to-r from-blue-500 to-cyan-500"
  />

  <KpiCard
    title="Rejected Reviews"
    value={String(metrics?.rejectedReviews ?? 0)}
    trend="Rejected"
    color="bg-gradient-to-r from-red-500 to-rose-500"
  />

  {/* Cases */}

  <KpiCard
    title="Active Cases"
    value={String(metrics?.activeBankruptcies ?? 0)}
    trend="Open bankruptcies"
    color="bg-gradient-to-r from-indigo-500 to-blue-600"
  />

  <KpiCard
    title="Legal Reviews"
    value={String(metrics?.openLegalReviews ?? 0)}
    trend="Attorney action"
    color="bg-gradient-to-r from-pink-500 to-rose-600"
  />

  <KpiCard
    title="Reopened Cases"
    value={String(metrics?.reopenedCases ?? 0)}
    trend="Reactivated"
    color="bg-gradient-to-r from-violet-500 to-purple-500"
  />

  <KpiCard
    title="Converted Cases"
    value={String(metrics?.convertedCases ?? 0)}
    trend="Chapter changes"
    color="bg-gradient-to-r from-fuchsia-500 to-pink-500"
  />

  {/* Claims */}

  <KpiCard
    title="Open Claims"
    value={String(metrics?.openClaims ?? 0)}
    trend="Awaiting filing"
    color="bg-gradient-to-r from-sky-500 to-blue-500"
  />

  <KpiCard
    title="Filed Claims"
    value={String(metrics?.filedClaims ?? 0)}
    trend="Submitted"
    color="bg-gradient-to-r from-teal-500 to-cyan-500"
  />

  <KpiCard
    title="Paid Claims"
    value={String(metrics?.paidClaims ?? 0)}
    trend="Recoveries"
    color="bg-gradient-to-r from-green-600 to-lime-500"
  />

  <KpiCard
    title="POC Tasks"
    value={String(metrics?.openPocTasks ?? 0)}
    trend="Proof of claim"
    color="bg-gradient-to-r from-orange-600 to-amber-600"
  />

  {/* Operations */}

  <KpiCard
    title="Open Tasks"
    value={String(metrics?.openTasks ?? 0)}
    trend="Pending work"
    color="bg-gradient-to-r from-yellow-500 to-orange-500"
  />

  <KpiCard
    title="Completed Tasks"
    value={String(metrics?.completedTasks ?? 0)}
    trend="Finished"
    color="bg-gradient-to-r from-green-500 to-teal-500"
  />

  <KpiCard
    title="Scrubs Today"
    value={String(metrics?.scrubsRunToday ?? 0)}
    trend="Runs completed"
    color="bg-gradient-to-r from-purple-500 to-indigo-500"
  />

  <KpiCard
    title="Matches Today"
    value={String(metrics?.matchesFoundToday ?? 0)}
    trend="Matches found"
    color="bg-gradient-to-r from-cyan-500 to-sky-500"
  />
</section>

      <AppCard title="Queue Overview">
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-4
          "
        >
          {queues.map(
            (queue) => (
              <div
                key={
                  queue.name
                }
                onClick={() =>
                  navigate(
                    queue.route,
                  )
                }
                className="
                  rounded-2xl
                  border
                  p-5
                  cursor-pointer
                  transition-all
                  hover:bg-slate-100
                  dark:hover:bg-slate-800
                "
              >
                <div
                  className="
                    text-sm
                    font-medium
                  "
                >
                  {queue.name}
                </div>

                <div
                  className="
                    mt-3
                    text-4xl
                    font-bold
                  "
                >
                  {loading
                    ? '...'
                    : queue.count}
                </div>
              </div>
            ),
          )}
        </div>
      </AppCard>

      <AppCard title="Quick Actions">
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-5
            gap-4
          "
        >
          {quickActions.map(
            (item) => (
              <button
                key={
                  item.title
                }
                onClick={() =>
                  navigate(
                    item.route,
                  )
                }
                className="
                  border
                  rounded-xl
                  p-6
                  text-left
                  transition-all
                  hover:bg-slate-100
                  dark:hover:bg-slate-800
                "
              >
                <div className="font-semibold">
                  {item.title}
                </div>
              </button>
            ),
          )}
        </div>
      </AppCard>
    </div>
  )
}