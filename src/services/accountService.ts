import { apiClient } from './apiClient'
 
import type { PagedResponse } from '@/types/api'

import {
  AccountSearchResponse,
  PagedResult,
  Account,
} from '@/types/account'

export async function getAccounts(
  page: number,
  pageSize: number,
) {
  const response =
    await apiClient.get<
      PagedResponse<Account>
    >('/api/accounts', {
      params: {
        page,
        pageSize,
      },
    })

  return response.data
}

export async function getAccount(
  id: number,
) {
  const response =
    await apiClient.get<Account>(
      `/api/accounts/${id}`,
    )

  return response.data
}


export async function searchAccounts(
  searchType: string,
  searchValue: string,
  page = 1,
  pageSize = 20,
) {
  const response =
    await apiClient.get<
      PagedResult<AccountSearchResponse>
    >('/api/accounts/search', {
      params: {
        searchType,
        searchValue,
        page,
        pageSize,
      },
    })

  return response.data
}

export async function getAccountDashboard(
  accountId: number,
) {
  const response =
    await apiClient.get(
      `/api/accounts/${accountId}/dashboard`,
    )

  return response.data
}