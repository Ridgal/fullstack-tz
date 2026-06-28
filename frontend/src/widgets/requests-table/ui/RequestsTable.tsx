import type { Request } from 'entities/request'
import { PriorityBadge, StatusBadge } from 'entities/request'
import { DeleteRequestButton } from 'features/delete-request'
import { UpdateRequestStatus } from 'features/update-request-status'
import { UnorderedListOutlined } from '@ant-design/icons'
import { Card, Empty, Space, Table, Typography } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { formatDateTime } from 'shared/lib/formatDate'

type RequestsTableProps = {
  items: Request[]
  isAdmin: boolean
  page: number
  total: number
  onRefresh: () => void
  onPageChange: (page: number) => void
}

export function RequestsTable({
  items,
  isAdmin,
  page,
  total,
  onRefresh,
  onPageChange,
}: RequestsTableProps) {
  const columns: ColumnsType<Request> = [
    {
      title: 'Заголовок',
      dataIndex: 'title',
      key: 'title',
      width: 180,
      render: (title: string) => (
        <Typography.Text strong className="table-title">
          {title}
        </Typography.Text>
      ),
    },
    {
      title: 'Описание',
      dataIndex: 'description',
      key: 'description',
      responsive: ['md'],
      render: (description: string | null) => (
        <Typography.Paragraph
          type="secondary"
          ellipsis={{ rows: 2 }}
          className="table-description"
        >
          {description ?? '—'}
        </Typography.Paragraph>
      ),
    },
    {
      title: 'Статус',
      key: 'status',
      width: 200,
      render: (_, record) => (
        <Space direction="vertical" size={8} className="status-cell">
          <StatusBadge status={record.status} />
          <UpdateRequestStatus
            request={record}
            onUpdated={onRefresh}
          />
        </Space>
      ),
    },
    {
      title: 'Приоритет',
      dataIndex: 'priority',
      key: 'priority',
      width: 120,
      render: (priority: Request['priority']) => (
        <PriorityBadge priority={priority} />
      ),
    },
    {
      title: 'Создана',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 150,
      responsive: ['lg'],
      render: (value: string) => (
        <Typography.Text type="secondary">{formatDateTime(value)}</Typography.Text>
      ),
    },
    {
      title: 'Действия',
      key: 'actions',
      width: 80,
      align: 'center',
      render: (_, record) => (
        <DeleteRequestButton
          request={record}
          isAdmin={isAdmin}
          onDeleted={onRefresh}
        />
      ),
    },
  ]

  return (
    <Card
      title={
        <span className="card-title-with-icon">
          <UnorderedListOutlined /> Список заявок
        </span>
      }
      className="surface-card table-card fade-in"
      variant="borderless"
    >
      <Table
        rowKey="id"
        columns={columns}
        dataSource={items}
        scroll={{ x: 760 }}
        locale={{
          emptyText: (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="Заявки не найдены"
            >
              <Typography.Text type="secondary">
                Измените фильтры или создайте новую заявку
              </Typography.Text>
            </Empty>
          ),
        }}
        pagination={{
          current: page,
          total,
          pageSize: 3,
          showSizeChanger: false,
          hideOnSinglePage: true,
          onChange: onPageChange,
          showTotal: (count, range) =>
            `${range[0]}-${range[1]} из ${count} заявок`,
        }}
        className="requests-table"
      />
    </Card>
  )
}
