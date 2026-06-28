import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { normalizeApiError } from 'shared/api/client'
import { requestsApi } from '../api/requestsApi'
import type {
  CreateRequestPayload,
  PaginatedRequests,
  Request,
  RequestsQuery,
  UpdateRequestPayload,
} from './types'

type RequestsState = {
  data: PaginatedRequests | null
  filters: Pick<
    RequestsQuery,
    'status' | 'priority' | 'q' | 'sort_by' | 'sort_order'
  >
  page: number
  loading: boolean
  mutating: boolean
  error: string | null
}

const initialState: RequestsState = {
  data: null,
  filters: {
    sort_by: 'created_at',
    sort_order: 'desc',
  },
  page: 1,
  loading: false,
  mutating: false,
  error: null,
}

export const fetchRequests = createAsyncThunk<
  PaginatedRequests,
  void,
  { state: { requests: RequestsState }; rejectValue: string }
>('requests/fetchRequests', async (_, { getState, rejectWithValue }) => {
  try {
    const { filters, page } = getState().requests

    return await requestsApi.list({
      ...filters,
      page,
      page_size: 3,
    })
  } catch (error) {
    return rejectWithValue(normalizeApiError(error).message)
  }
})

export const createRequest = createAsyncThunk<
  Request,
  CreateRequestPayload,
  { rejectValue: string }
>('requests/createRequest', async (payload, { rejectWithValue }) => {
  try {
    return await requestsApi.create(payload)
  } catch (error) {
    return rejectWithValue(normalizeApiError(error).message)
  }
})

export const updateRequestStatus = createAsyncThunk<
  Request,
  { id: number; payload: UpdateRequestPayload },
  { rejectValue: string }
>('requests/updateRequestStatus', async ({ id, payload }, { rejectWithValue }) => {
  try {
    return await requestsApi.update(id, payload)
  } catch (error) {
    return rejectWithValue(normalizeApiError(error).message)
  }
})

export const deleteRequest = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>('requests/deleteRequest', async (id, { rejectWithValue }) => {
  try {
    await requestsApi.remove(id)
    return id
  } catch (error) {
    return rejectWithValue(normalizeApiError(error).message)
  }
})

export const requestsSlice = createSlice({
  name: 'requests',
  initialState,
  reducers: {
    setFilters: (
      state,
      action: PayloadAction<Partial<RequestsState['filters']>>,
    ) => {
      state.filters = { ...state.filters, ...action.payload }
      state.page = 1
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload
    },
    clearRequestsError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRequests.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchRequests.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(fetchRequests.rejected, (state, action) => {
        state.loading = false
        state.data = null
        state.error = action.payload ?? 'Не удалось загрузить заявки'
      })
      .addCase(createRequest.pending, (state) => {
        state.mutating = true
        state.error = null
      })
      .addCase(createRequest.fulfilled, (state) => {
        state.mutating = false
      })
      .addCase(createRequest.rejected, (state, action) => {
        state.mutating = false
        state.error = action.payload ?? 'Не удалось создать заявку'
      })
      .addCase(updateRequestStatus.pending, (state) => {
        state.mutating = true
        state.error = null
      })
      .addCase(updateRequestStatus.fulfilled, (state, action) => {
        state.mutating = false
        if (!state.data) {
          return
        }

        state.data.items = state.data.items.map((request) =>
          request.id === action.payload.id ? action.payload : request,
        )
      })
      .addCase(updateRequestStatus.rejected, (state, action) => {
        state.mutating = false
        state.error = action.payload ?? 'Не удалось изменить статус'
      })
      .addCase(deleteRequest.pending, (state) => {
        state.mutating = true
        state.error = null
      })
      .addCase(deleteRequest.fulfilled, (state, action) => {
        state.mutating = false
        if (!state.data) {
          return
        }

        state.data.items = state.data.items.filter(
          (request) => request.id !== action.payload,
        )
        state.data.total = Math.max(0, state.data.total - 1)
      })
      .addCase(deleteRequest.rejected, (state, action) => {
        state.mutating = false
        state.error = action.payload ?? 'Не удалось удалить заявку'
      })
  },
})

export const { clearRequestsError, setFilters, setPage } = requestsSlice.actions
export const requestsReducer = requestsSlice.reducer
