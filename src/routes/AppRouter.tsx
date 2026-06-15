import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import { MainLayout } from '@/layouts/MainLayout'

import DashboardPage from '@/pages/DashboardPage'

import AccountsPage from '@/pages/AccountsPage'
import AccountDetailsPage from '@/pages/AccountDetailsPage'

import ContactsPage from '@/pages/ContactsPage'
import ContactDetailsPage from '@/pages/ContactDetailsPage'

import ClientsPage from '@/pages/ClientsPage'
import ClientDetailsPage from '@/pages/ClientDetailsPage'

import CasesPage from '@/pages/CasesPage'
import BankruptcyCaseDetailsPage from '@/pages/BankruptcyCaseDetailsPage'

import DebtorsPage from '@/pages/DebtorsPage'
import DebtorDetailsPage from '@/pages/DebtorDetailsPage'

import CourtsPage from '@/pages/CourtsPage'
//import CourtDetailsPage from '@/pages/CourtDetailsPage'

import TrusteesPage from '@/pages/TrusteesPage'
import TrusteeDetailsPage from '@/pages/TrusteeDetailsPage'

import AttorneysPage from '@/pages/AttorneysPage'
import AttorneyDetailsPage from '@/pages/AttorneyDetailsPage'

import MatchingPage from '@/pages/MatchingPage'
import PendingMatchingPage from '@/pages/PendingMatchingPage'
import UnmatchedPage from '@/pages/UnmatchedPage'

import FlaggedPage from '@/pages/FlaggedPage'
import LegalReviewPage from '@/pages/LegalReviewPage'
import FilingQueuePage from '@/pages/FilingQueuePage'

import ClaimsPage from '@/pages/ClaimsPage'
import ClaimDetailsPage from '@/pages/ClaimDetailsPage'

import ClaimDocumentsPage from '@/pages/ClaimDocumentsPage'
import ClaimPaymentsPage from '@/pages/ClaimPaymentsPage'

import TimelinePage from '@/pages/TimelinePage'
import TimelineEventsPage from '@/pages/TimelineEventsPage'

import ImportsPage from '@/pages/ImportsPage'
import ScrubbingPage from '@/pages/ScrubbingPage'

import ReportsPage from '@/pages/ReportsPage'
import AnalyticsPage from '@/pages/AnalyticsPage'

import SettingsPage from '@/pages/SettingsPage'
import MultipleMatchDetailPage from '@/pages/MatchReviewDetailsPage'
import NoMatchDetailsPage from '@/pages/NoMatchDetailsPage'
import AccountDashboardPage from '@/pages/AccountDashboardPage'
import ScrubInventoryViewPage from '@/pages/ScrubInventoryViewPage'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={<MainLayout />}
        >
          <Route
            path="/"
            element={<DashboardPage />}
          />

          {/* Accounts */}
          <Route
            path="/accounts"
            element={<AccountsPage />}
          />
          <Route
            path="/accounts/:accountId"
            element={<AccountDashboardPage />}
          />
          {/* <Route
            path="/accounts/:id"
            element={
              <AccountDetailsPage />
            }
          /> */}

          {/* Contacts */}
          <Route
            path="/contacts"
            element={<ContactsPage />}
          />

          <Route
            path="/contacts/:id"
            element={
              <ContactDetailsPage />
            }
          />

          {/* Clients */}
          <Route
            path="/clients"
            element={<ClientsPage />}
          />

          <Route
            path="/clients/:id"
            element={
              <ClientDetailsPage />
            }
          />

          {/* Bankruptcy */}
          <Route
            path="/cases"
            element={<CasesPage />}
          />

          <Route
            path="/bankruptcy-cases/:id"
            element={
              <BankruptcyCaseDetailsPage />
            }
          />

          <Route
            path="/debtors"
            element={<DebtorsPage />}
          />

          <Route
            path="/debtors/:id"
            element={
              <DebtorDetailsPage />
            }
          />

          <Route
            path="/courts"
            element={<CourtsPage />}
          />

          {/* <Route
            path="/courts/:id"
            element={
              <CourtDetailsPage />
            }
          /> */}

          <Route
            path="/trustees"
            element={<TrusteesPage />}
          />

          <Route
            path="/trustees/:id"
            element={
              <TrusteeDetailsPage />
            }
          />

          <Route
            path="/attorneys"
            element={<AttorneysPage />}
          />

          <Route
            path="/attorneys/:id"
            element={
              <AttorneyDetailsPage />
            }
          />

          {/* Matching */}
          <Route
            path="/matching/pending"
            element={
              <PendingMatchingPage />
            }
          />

          <Route
            path="/matching/no-match"
            element={
              <UnmatchedPage />
            }
          />
          <Route
            path="/matching/no-match/:scrubResultId"
            element={
              <NoMatchDetailsPage />
            }
          />
          <Route
            path="/matching/multiple"
            element={
              <MatchingPage />
            }
          />

          <Route
            path="/matching/reviews"
            element={
              <MatchingPage />
            }
          />
          <Route
              path="/matching/multiple/:matchGroupId"
              element={<MultipleMatchDetailPage />}
            />
          {/* Tasks */}
          <Route
            path="/tasks"
            element={
              <LegalReviewPage />
            }
          />

          <Route
            path="/tasks/flagged"
            element={
              <FlaggedPage />
            }
          />

          <Route
            path="/tasks/legal-review"
            element={
              <LegalReviewPage />
            }
          />

          <Route
            path="/tasks/poc-filing"
            element={
              <FilingQueuePage />
            }
          />

          {/* Claims */}
          <Route
            path="/claims"
            element={<ClaimsPage />}
          />

          <Route
            path="/claims/:id"
            element={
              <ClaimDetailsPage />
            }
          />

          <Route
            path="/claim-documents"
            element={
              <ClaimDocumentsPage />
            }
          />

          <Route
            path="/claim-payments"
            element={
              <ClaimPaymentsPage />
            }
          />

          {/* Timeline */}
          <Route
            path="/timeline"
            element={<TimelinePage />}
          />

          <Route
            path="/timeline-events"
            element={
              <TimelineEventsPage />
            }
          />

          {/* Operations */}
          <Route
            path="/imports"
            element={<ImportsPage />}
          />

          <Route
            path="/scrubbing"
            element={<ScrubbingPage />}
          />

          <Route
            path="/scrubbing/:inventoryId"
            element={
              <ScrubInventoryViewPage />
            }
          />

          {/* Reporting */}
          <Route
            path="/reports"
            element={<ReportsPage />}
          />

          <Route
            path="/analytics"
            element={<AnalyticsPage />}
          />

          {/* Settings */}
          <Route
            path="/settings"
            element={<SettingsPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}