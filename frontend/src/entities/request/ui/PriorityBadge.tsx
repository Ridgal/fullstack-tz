import { Tag } from 'antd'
import { PRIORITY_LABELS, PRIORITY_TAG_COLOR } from '../model/constants'
import type { RequestPriority } from '../model/types'

type PriorityBadgeProps = {
  priority: RequestPriority
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <Tag color={PRIORITY_TAG_COLOR[priority]} className="status-tag">
      {PRIORITY_LABELS[priority]}
    </Tag>
  )
}
