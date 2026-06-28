import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { normalizeApiError } from 'shared/api/client'
import { loginAdmin } from '../api/authApi'
import {
  clearAuthToken,
  isAuthenticated,
  setAuthToken,
} from '../lib/tokenStorage'

type LoginPayload = {
  username: string
  password: string
}

type SessionState = {
  isAdmin: boolean
  loading: boolean
  error: string | null
}

const initialState: SessionState = {
  isAdmin: isAuthenticated(),
  loading: false,
  error: null,
}

export const login = createAsyncThunk<
  void,
  LoginPayload,
  { rejectValue: string }
>('session/login', async ({ username, password }, { rejectWithValue }) => {
  try {
    const response = await loginAdmin(username, password)
    setAuthToken(response.access_token)
  } catch (error) {
    return rejectWithValue(normalizeApiError(error).message)
  }
})

export const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    logout: (state) => {
      clearAuthToken()
      state.isAdmin = false
      state.error = null
      state.loading = false
    },
    clearSessionError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state) => {
        state.loading = false
        state.isAdmin = true
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.isAdmin = false
        state.error = action.payload ?? 'Ошибка входа'
      })
  },
})

export const { clearSessionError, logout } = sessionSlice.actions
export const sessionReducer = sessionSlice.reducer
