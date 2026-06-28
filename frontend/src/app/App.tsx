import { RequestsPage } from 'pages/requests'
import { ConfigProvider } from 'antd'
import ruRU from 'antd/locale/ru_RU'
import 'app/styles/global.css'

const theme = {
  token: {
    colorPrimary: '#4f46e5',
    colorInfo: '#0ea5e9',
    colorSuccess: '#10b981',
    colorWarning: '#f59e0b',
    colorError: '#ef4444',
    borderRadius: 12,
    fontFamily:
      "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    controlHeight: 40,
  },
  components: {
    Card: {
      paddingLG: 20,
    },
    Table: {
      headerBg: '#f8fafc',
      rowHoverBg: '#f5f3ff',
    },
    Layout: {
      headerBg: 'transparent',
      bodyBg: 'transparent',
    },
  },
}

export function App() {
  return (
    <ConfigProvider locale={ruRU} theme={theme}>
      <RequestsPage />
    </ConfigProvider>
  )
}
