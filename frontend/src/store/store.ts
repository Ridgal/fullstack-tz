import { configureStore } from '@reduxjs/toolkit'
import { requestsReducer } from 'entities/request'
import { sessionReducer } from 'entities/session'

export const store = configureStore({
  reducer: {
    requests: requestsReducer,
    session: sessionReducer,
  },
  devTools: import.meta.env.DEV,
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
