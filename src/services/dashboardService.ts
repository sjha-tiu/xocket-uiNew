import { apiClient } from './apiClient'

import type {
  DashboardMetrics,
  DashboardActivity,
} from '@/types/dashboard'

export async function getDashboardMetrics() {
  const response =
    await apiClient.get<DashboardMetrics>(
      '/api/dashboard/metrics',
    )

  return response.data
}

export async function getDashboardActivity() {
  const response =
    await apiClient.get<
      DashboardActivity[]
    >('/api/dashboard/activity')

  return response.data
}