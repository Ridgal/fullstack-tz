import axios from 'axios'
import { API_BASE_URL } from 'shared/config/api'
import { getAuthToken } from 'entities/session/lib/tokenStorage'

export class ApiError extends Error {
  status: number
  detail?: unknown

  constructor(message: string, status: number, detail?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.detail = detail
  }
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
})

apiClient.interceptors.request.use((config) => {
  if (config.headers?.get('X-Skip-Auth') === 'true') {
    config.headers.delete('X-Skip-Auth')
    return config
  }

  if (config.url?.startsWith('/requests')) {
    const token = getAuthToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }

  return config
})

export function normalizeApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail ?? error.response?.data
    const message =
      typeof detail === 'string'
        ? detail
        : error.message || 'Ошибка запроса к API'

    return new ApiError(message, error.response?.status ?? 0, detail)
  }

  if (error instanceof Error) {
    return new ApiError(error.message, 0)
  }

  return new ApiError('Неизвестная ошибка', 0)
}
