import { Tag } from 'antd'
import { STATUS_LABELS, STATUS_TAG_COLOR } from '../model/constants'
import type { RequestStatus } from '../model/types'

type StatusBadgeProps = {
  status: RequestStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Tag color={STATUS_TAG_COLOR[status]} className="status-tag">
      {STATUS_LABELS[status]}
    </Tag>
  )
}
