import {
  PRIORITY_OPTIONS,
  createRequest,
  fetchRequests,
  type RequestPriority,
} from 'entities/request'
import { useAppDispatch, useAppSelector } from 'store'
import { PlusOutlined } from '@ant-design/icons'
import { Alert, Button, Card, Form, Input, Select } from 'antd'

type CreateRequestFields = {
  title: string
  description?: string
  priority: RequestPriority
}

export function CreateRequestForm() {
  const dispatch = useAppDispatch()
  const { error, mutating } = useAppSelector((state) => state.requests)
  const [form] = Form.useForm<CreateRequestFields>()

  async function handleSubmit(values: CreateRequestFields) {
    try {
      await dispatch(createRequest({
        title: values.title,
        description: values.description || null,
        priority: values.priority,
      })).unwrap()
      form.resetFields()
      void dispatch(fetchRequests())
    } catch {
      // Error text is stored in Redux and rendered below.
    }
  }

  return (
    <Card
      title="Новая заявка"
      className="surface-card create-request-card"
      variant="borderless"
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ priority: 'normal' }}
        onFinish={handleSubmit}
      >
        <Form.Item
          label="Заголовок"
          name="title"
          rules={[
            { required: true, message: 'Введите заголовок' },
            { min: 3, message: 'Минимум 3 символа' },
            { max: 120, message: 'Максимум 120 символов' },
          ]}
        >
          <Input placeholder="Например: Починить принтер" maxLength={120} />
        </Form.Item>

        <Form.Item label="Описание" name="description">
          <Input.TextArea
            placeholder="Дополнительные детали"
            rows={4}
            maxLength={1000}
            showCount
          />
        </Form.Item>

        <Form.Item label="Приоритет" name="priority">
          <Select options={PRIORITY_OPTIONS} />
        </Form.Item>

        {error && (
          <Alert type="error" message={error} showIcon className="form-alert" />
        )}

        <Button
          type="primary"
          htmlType="submit"
          icon={<PlusOutlined />}
          loading={mutating}
          block
          className="hover-lift"
        >
          Создать заявку
        </Button>
      </Form>
    </Card>
  )
}
