import { useState } from 'react'
import { LoginOutlined, LogoutOutlined, UserOutlined } from '@ant-design/icons'
import { Alert, Button, Form, Input, Modal, Space, Tag, Typography } from 'antd'
import { clearSessionError, login, logout } from 'entities/session'
import { useAppDispatch, useAppSelector } from 'store'

type AdminLoginFormProps = {
  isLoggedIn: boolean
}

type LoginFields = {
  username: string
  password: string
}

export function AdminLoginForm({ isLoggedIn }: AdminLoginFormProps) {
  const dispatch = useAppDispatch()
  const { error, loading } = useAppSelector((state) => state.session)
  const [open, setOpen] = useState(false)
  const [form] = Form.useForm<LoginFields>()

  async function handleSubmit(values: LoginFields) {
    try {
      await dispatch(login(values)).unwrap()
      setOpen(false)
      form.resetFields()
    } catch {
      // Error text is stored in Redux and rendered below.
    }
  }

  function handleLogout() {
    dispatch(logout())
  }

  if (isLoggedIn) {
    return (
      <Space wrap className="admin-bar">
        <Tag icon={<UserOutlined />} color="success" className="admin-bar__tag">
          Администратор
        </Tag>
        <Button
          icon={<LogoutOutlined />}
          onClick={handleLogout}
          className="hover-lift"
        >
          Выйти
        </Button>
      </Space>
    )
  }

  return (
    <>
      <Button
        type="primary"
        icon={<LoginOutlined />}
        onClick={() => setOpen(true)}
        className="hover-lift"
      >
        Вход для админа
      </Button>

      <Modal
        title="Вход администратора"
        open={open}
        onCancel={() => {
          setOpen(false)
          dispatch(clearSessionError())
        }}
        footer={null}
        destroyOnHidden
        centered
      >
        <Typography.Paragraph type="secondary">
          Учётные данные по умолчанию: admin / admin
        </Typography.Paragraph>

        <Form
          form={form}
          layout="vertical"
          initialValues={{ username: 'admin', password: 'admin' }}
          onFinish={handleSubmit}
        >
          <Form.Item
            label="Логин"
            name="username"
            rules={[{ required: true, message: 'Введите логин' }]}
          >
            <Input prefix={<UserOutlined />} autoComplete="username" />
          </Form.Item>

          <Form.Item
            label="Пароль"
            name="password"
            rules={[{ required: true, message: 'Введите пароль' }]}
          >
            <Input.Password autoComplete="current-password" />
          </Form.Item>

          {error && (
            <Alert type="error" message={error} showIcon className="form-alert" />
          )}

          <Button type="primary" htmlType="submit" loading={loading} block>
            Войти
          </Button>
        </Form>
      </Modal>
    </>
  )
}
