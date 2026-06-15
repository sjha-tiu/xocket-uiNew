import { PaginationParams } from '@/types/PaginationParams'
import { apiClient } from './apiClient'

  
export async function getNoMatchQueue(  params: PaginationParams,
) {
  const response =
    await apiClient.get(
      '/api/queues/no-match',
      {
        params,
      },
    )

  return response.data
}

export async function getNoMatchDetails(
  scrubResultId: number,
) {
  const response =
    await apiClient.get(
      `/api/queues/no-match/${scrubResultId}`,
    )

  return response.data
}

export async function resolveNoMatch(
  scrubResultId: number,
) {
  const response =
    await apiClient.post(
      `/api/queues/no-match/${scrubResultId}/resolve`,
    )

  return response.data
}


export async function getMultipleMatchQueue(params: PaginationParams,) {
  const response =
    await apiClient.get(
      '/api/queues/multiple-match', {
        params,
      },
    )

  return response.data
}

export async function getMultipleMatchDetail(
  matchGroupId: string,
) {
  const response =
    await apiClient.get(
      `/api/queues/multiple-match/${matchGroupId}`,
    )

  return response.data
}

export async function acceptMatchReview(
  matchReviewId: number, 
) {
  await apiClient.post(
    `/api/matching/reviews/${matchReviewId}/accept`,
  )
}

export async function getPendingMatchingQueue(params: PaginationParams,) {
  const response =
    await apiClient.get (
      '/api/queues/pending-matching', {
        params,
      },
    )

  return response.data
}

export async function getAllPendingReviews(
  params: PaginationParams,
) {
  const response =
    await apiClient.get(
      '/api/matching/reviews_all_pending',
      {
        params,
      },
    )

  return response.data
}

export async function getLegalReviewQueue(params: PaginationParams,) {
  const response =
    await apiClient.get(
      '/api/queues/legal-review',{
        params,
      },
    )

  return response.data
}

export async function getPocFilingQueue(params: PaginationParams,) {
  const response =
    await apiClient.get(
      '/api/queues/poc-filing',{
        params,
      },
    )

  return response.data
}

export async function getFlaggedAccountsQueue(params: PaginationParams,) {
  const response =
    await apiClient.get(
      '/api/queues/flagged-accounts',{
        params,
      },
    )

  return response.data
}

