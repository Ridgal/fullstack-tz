import { useEffect } from 'react'
import {
  clearRequestsError,
  fetchRequests,
  setFilters,
  setPage,
} from 'entities/request'
import { AdminLoginForm } from 'features/auth-login'
import { CreateRequestForm } from 'features/create-request'
import {
  RequestsFilters,
  type RequestsFiltersState,
} from 'features/requests-filters'
import { RequestsTable } from 'widgets/requests-table'
import { useAppDispatch, useAppSelector } from 'store'
import { FileTextOutlined } from '@ant-design/icons'
import { Alert, Layout, Spin, Typography } from 'antd'

const { Header, Content, Footer } = Layout

export function RequestsPage() {
  const dispatch = useAppDispatch()
  const { data, error, filters, loading, page } = useAppSelector(
    (state) => state.requests,
  )
  const isAdmin = useAppSelector((state) => state.session.isAdmin)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void dispatch(fetchRequests())
    }, 300)

    return () => window.clearTimeout(timer)
  }, [dispatch, filters, page])

  function handleFiltersChange(nextFilters: RequestsFiltersState) {
    dispatch(setFilters(nextFilters))
  }

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <div className="app-header__inner">
          <div className="app-header__brand fade-in">
            <div className="app-header__icon">
              <FileTextOutlined />
            </div>
            <div>
              <Typography.Title level={3} className="app-header__title">
                Внутренние заявки
              </Typography.Title>
              <Typography.Paragraph type="secondary" className="app-header__subtitle">
                Создание, фильтрация и управление заявками
              </Typography.Paragraph>
            </div>
          </div>

          <AdminLoginForm
            isLoggedIn={isAdmin}
          />
        </div>
      </Header>

      <Content className="app-content">
        <div className="requests-page-grid">
          <aside className="sidebar-sticky fade-in">
            <CreateRequestForm />
          </aside>

          <main className="content-stack">
            <RequestsFilters value={filters} onChange={handleFiltersChange} />

            {error && (
              <Alert
                type="error"
                message={error}
                showIcon
                closable
                onClose={() => dispatch(clearRequestsError())}
                className="fade-in"
              />
            )}

            <Spin spinning={loading} description="Загрузка заявок…" size="large">
              <RequestsTable
                items={data?.items ?? []}
                isAdmin={isAdmin}
                page={data?.page ?? page}
                total={data?.total ?? 0}
                onRefresh={() => void dispatch(fetchRequests())}
                onPageChange={(nextPage) => {
                  dispatch(setPage(nextPage))
                }}
              />
            </Spin>
          </main>
        </div>
      </Content>

      <Footer className="app-footer">
        © 2026 ООО «Сетевые решения». Все права защищены.
      </Footer>
    </Layout>
  )
}
