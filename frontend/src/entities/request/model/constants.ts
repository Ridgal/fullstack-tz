import type { RequestPriority, RequestStatus } from './types'

export const STATUS_LABELS: Record<RequestStatus, string> = {
  new: 'Новая',
  in_progress: 'В работе',
  done: 'Выполнена',
}

export const PRIORITY_LABELS: Record<RequestPriority, string> = {
  low: 'Низкий',
  normal: 'Обычный',
  high: 'Высокий',
}

export const STATUS_OPTIONS = Object.entries(STATUS_LABELS).map(
  ([value, label]) => ({ value, label }),
)

export const PRIORITY_OPTIONS = Object.entries(PRIORITY_LABELS).map(
  ([value, label]) => ({ value, label }),
)

export const SORT_BY_OPTIONS = [
  { value: 'created_at', label: 'Дата создания' },
  { value: 'priority', label: 'Приоритет' },
]

export const SORT_ORDER_OPTIONS = [
  { value: 'desc', label: 'По убыванию' },
  { value: 'asc', label: 'По возрастанию' },
]

export const STATUS_TAG_COLOR: Record<RequestStatus, string> = {
  new: 'blue',
  in_progress: 'gold',
  done: 'green',
}

export const PRIORITY_TAG_COLOR: Record<RequestPriority, string> = {
  low: 'default',
  normal: 'purple',
  high: 'red',
}
