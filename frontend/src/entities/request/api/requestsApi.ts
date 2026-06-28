import { apiClient } from 'shared/api/client'
import type {
  CreateRequestPayload,
  PaginatedRequests,
  Request,
  RequestsQuery,
  UpdateRequestPayload,
} from '../model/types'

function buildQuery(params: RequestsQuery): URLSearchParams {
  const search = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      search.set(key, String(value))
    }
  })

  return search
}

export const requestsApi = {
  async list(params: RequestsQuery = {}) {
    const response = await apiClient.get<PaginatedRequests>('/requests', {
      params: buildQuery(params),
    })

    return response.data
  },

  async create(payload: CreateRequestPayload) {
    const response = await apiClient.post<Request>('/requests', payload)

    return response.data
  },

  async update(id: number, payload: UpdateRequestPayload) {
    const response = await apiClient.patch<Request>(`/requests/${id}`, payload)

    return response.data
  },

  async remove(id: number) {
    await apiClient.delete<void>(`/requests/${id}`)
  },
}
