import type { RequestsQuery } from 'entities/request'
import {
  PRIORITY_OPTIONS,
  SORT_BY_OPTIONS,
  SORT_ORDER_OPTIONS,
  STATUS_OPTIONS,
} from 'entities/request'
import { FilterOutlined, SearchOutlined } from '@ant-design/icons'
import { Card, Input, Select } from 'antd'

export type RequestsFiltersState = Pick<
  RequestsQuery,
  'status' | 'priority' | 'q' | 'sort_by' | 'sort_order'
>

type RequestsFiltersProps = {
  value: RequestsFiltersState
  onChange: (value: RequestsFiltersState) => void
}

export function RequestsFilters({ value, onChange }: RequestsFiltersProps) {
  function updateField<K extends keyof RequestsFiltersState>(
    key: K,
    fieldValue: RequestsFiltersState[K],
  ) {
    onChange({ ...value, [key]: fieldValue })
  }

  return (
    <Card
      title={
        <span className="card-title-with-icon">
          <FilterOutlined />
          <span className="filter-title">Фильтры и поиск</span>
        </span>
      }
      className="surface-card filters-card"
      variant="borderless"
    >
      <div className="filters-grid">
        <div className="filter-field filter-field--search">
          <label className="filter-label">Поиск</label>
          <Input
            allowClear
            prefix={<SearchOutlined className="filter-icon" />}
            placeholder="Заголовок или описание"
            value={value.q ?? ''}
            onChange={(event) =>
              updateField('q', event.target.value || undefined)
            }
          />
        </div>

        <div className="filter-field">
          <label className="filter-label">Статус</label>
          <Select
            allowClear
            placeholder="Все статусы"
            value={value.status}
            onChange={(nextValue) => updateField('status', nextValue)}
            options={STATUS_OPTIONS}
            style={{ width: '100%' }}
          />
        </div>

        <div className="filter-field">
          <label className="filter-label">Приоритет</label>
          <Select
            allowClear
            placeholder="Все приоритеты"
            value={value.priority}
            onChange={(nextValue) => updateField('priority', nextValue)}
            options={PRIORITY_OPTIONS}
            style={{ width: '100%' }}
          />
        </div>

        <div className="filter-field">
          <label className="filter-label">Сортировка</label>
          <Select
            value={value.sort_by ?? 'created_at'}
            onChange={(nextValue) => updateField('sort_by', nextValue)}
            options={SORT_BY_OPTIONS}
            style={{ width: '100%' }}
          />
        </div>

        <div className="filter-field">
          <label className="filter-label">Порядок</label>
          <Select
            value={value.sort_order ?? 'desc'}
            onChange={(nextValue) => updateField('sort_order', nextValue)}
            options={SORT_ORDER_OPTIONS}
            style={{ width: '100%' }}
          />
        </div>
      </div>
    </Card>
  )
}
