export type RequestStatus = 'new' | 'in_progress' | 'done'
export type RequestPriority = 'low' | 'normal' | 'high'
export type SortBy = 'created_at' | 'priority'
export type SortOrder = 'asc' | 'desc'

export type Request = {
  id: number
  title: string
  description: string | null
  status: RequestStatus
  priority: RequestPriority
  created_at: string
  updated_at: string
}

export type PaginatedRequests = {
  items: Request[]
  total: number
  page: number
  page_size: number
  pages: number
}

export type CreateRequestPayload = {
  title: string
  description?: string | null
  priority?: RequestPriority
}

export type UpdateRequestPayload = {
  title?: string
  description?: string | null
  status?: RequestStatus
  priority?: RequestPriority
}

export type RequestsQuery = {
  status?: RequestStatus
  priority?: RequestPriority
  q?: string
  sort_by?: SortBy
  sort_order?: SortOrder
  page?: number
  page_size?: number
}
