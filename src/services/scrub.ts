import { ScrubInventoryViewResponse } from '@/types/scrub'
import { apiClient } from './apiClient'

export interface InventoryItem {
  id: number
  clientId: number
  name: string
  status: string
  uploadedOnUtc: string
  lastRunOnUtc?: string
}

export interface PagedResult<T> {
  items: T[]
  totalCount: number
  page: number
  pageSize: number
}

export async function uploadInventory(
  clientId: number,
  inventoryName: string,
  file: File,
) {
  const formData = new FormData()

  formData.append(
    'clientId',
    clientId.toString(),
  )

  formData.append(
    'inventoryName',
    inventoryName,
  )

  formData.append(
    'file',
    file,
  )

  const response =
    await apiClient.post(
      '/api/scrub/inventories',
      formData,
      {
        headers: {
          'Content-Type':
            'multipart/form-data',
        },
      },
    )

  return response.data
}

export async function getInventories(
  page: number,
  pageSize: number,
) {
  const response =
    await apiClient.get<
      PagedResult<InventoryItem>
    >(
      '/api/scrub/inventories',
      {
        params: {
          page,
          pageSize,
        },
      },
    )

  return response.data
}

export async function runScrub(
  inventoryId: number,
) {
  await apiClient.post(
    `/api/scrub/inventories/${inventoryId}/run`,
  )
}


export async function getInventoryView(
  inventoryId: number,
) {
  const response =
    await apiClient.get<ScrubInventoryViewResponse>(
      `/api/scrubbing/${inventoryId}`,
    )

  return response.data
}