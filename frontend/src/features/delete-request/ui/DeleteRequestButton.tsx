import {
  deleteRequest,
  fetchRequests,
  type Request,
} from 'entities/request'
import { useAppDispatch, useAppSelector } from 'store'
import { DeleteOutlined } from '@ant-design/icons'
import { Button, Popconfirm, Tooltip } from 'antd'

type DeleteRequestButtonProps = {
  request: Request
  isAdmin: boolean
  onDeleted: () => void
}

export function DeleteRequestButton({
  request,
  isAdmin,
  onDeleted,
}: DeleteRequestButtonProps) {
  const dispatch = useAppDispatch()
  const mutating = useAppSelector((state) => state.requests.mutating)

  if (!isAdmin) {
    return null
  }

  const isDisabled = request.status === 'done' || mutating

  async function handleDelete() {
    try {
      await dispatch(deleteRequest(request.id)).unwrap()
      onDeleted()
      void dispatch(fetchRequests())
    } catch {
      // Error text is stored in Redux and rendered at page level.
    }
  }

  return (
    <Popconfirm
      title="Удалить заявку?"
      description={`«${request.title}» будет удалена без возможности восстановления.`}
      okText="Удалить"
      cancelText="Отмена"
      okButtonProps={{ danger: true, loading: mutating }}
      disabled={isDisabled}
      onConfirm={handleDelete}
    >
      <Tooltip
        title={
          request.status === 'done'
            ? 'Выполненные заявки нельзя удалить'
            : 'Удалить заявку'
        }
      >
        <Button
          danger
          type="text"
          icon={<DeleteOutlined />}
          disabled={isDisabled}
          loading={mutating}
          className="hover-lift"
        />
      </Tooltip>
    </Popconfirm>
  )
}
