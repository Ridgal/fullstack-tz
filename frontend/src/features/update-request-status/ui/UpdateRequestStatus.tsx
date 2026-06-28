import {
  fetchRequests,
  STATUS_OPTIONS,
  updateRequestStatus,
  type Request,
  type RequestStatus,
} from 'entities/request'
import { useAppDispatch, useAppSelector } from 'store'
import { Select } from 'antd'

type UpdateRequestStatusProps = {
  request: Request
  onUpdated: () => void
}

export function UpdateRequestStatus({
  request,
  onUpdated,
}: UpdateRequestStatusProps) {
  const dispatch = useAppDispatch()
  const mutating = useAppSelector((state) => state.requests.mutating)
  const isDisabled = request.status === 'done' || mutating

  async function handleChange(status: RequestStatus) {
    if (status === request.status) {
      return
    }

    try {
      await dispatch(
        updateRequestStatus({ id: request.id, payload: { status } }),
      ).unwrap()
      onUpdated()
      void dispatch(fetchRequests())
    } catch {
      // Error text is stored in Redux and rendered at page level.
    }
  }

  return (
    <Select
      size="small"
      value={request.status}
      disabled={isDisabled}
      loading={mutating}
      onChange={handleChange}
      options={STATUS_OPTIONS}
      style={{ minWidth: 130 }}
      className="status-select"
    />
  )
}
