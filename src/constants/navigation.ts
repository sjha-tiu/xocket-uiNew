import {
  LayoutDashboard,
  Users,
  UserCircle,
  Scale,
  AlertTriangle,
  ShieldAlert,
  FileText,
  FolderOpen,
  Clock3,
  BarChart3,
  Settings,
  Building2,
  Upload,
  Database,
} from 'lucide-react'

import type { NavigationItem } from '@/types/navigation'

export const navigation: NavigationItem[] = [
  {
    title: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
  },

  {
    title: 'Matching',
    icon: Scale,
    children: [
      {
        title: 'Pending Matching',
        path: '/matching/pending',
        icon: Scale,
      },
      {
        title: 'No Match',
        path: '/matching/no-match',
        icon: AlertTriangle,
      },
      {
        title: 'Multiple Match',
        path: '/matching/multiple',
        icon: AlertTriangle,
      },
      {
        title: 'Review Queue',
        path: '/matching/reviews',
        icon: ShieldAlert,
      },
    ],
  },

  {
    title: 'Accounts',
    icon: Users,
    children: [
      {
        title: 'Accounts',
        path: '/accounts',
        icon: Users,
      },
      {
        title: 'Contacts',
        path: '/contacts',
        icon: UserCircle,
      },
    ],
  },

  {
    title: 'Tasks',
    icon: Clock3,
    children: [
      {
        title: 'All Tasks',
        path: '/tasks',
        icon: Clock3,
      },
      {
        title: 'Flagged Accounts',
        path: '/tasks/flagged',
        icon: ShieldAlert,
      },
      {
        title: 'Legal Review',
        path: '/tasks/legal-review',
        icon: FileText,
      },
      {
        title: 'POC Filing',
        path: '/tasks/poc-filing',
        icon: FolderOpen,
      },
    ],
  },

  {
    title: 'Operations',
    icon: Database,
    children: [
      {
        title: 'Imports',
        path: '/imports',
        icon: Upload,
      },
      {
        title: 'Scrubbing',
        path: '/scrubbing',
        icon: Database,
      },
    ],
  },

  {
    title: 'Administration',
    icon: Building2,
    children: [
      {
        title: 'Clients',
        path: '/clients',
        icon: Building2,
      },
    ],
  },

  {
    title: 'Reporting',
    icon: BarChart3,
    children: [
      {
        title: 'Reports',
        path: '/reports',
        icon: BarChart3,
      },
      {
        title: 'Analytics',
        path: '/analytics',
        icon: BarChart3,
      },
    ],
  },

  {
    title: 'Settings',
    path: '/settings',
    icon: Settings,
  },
]