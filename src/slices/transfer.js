import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { profile } from 'slices/user'
const initialState = {
  loading: false,
  error: null,
  data: ''
}

const s = createSlice({
  name: 'transfer',
  initialState,
  reducers: {
    isLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    setTransfer: (state, action) => {
      state.data = action.payload
    }
  }
})
const { actions, reducer } = s
export default reducer
export const { isLoading, setError, setTransfer } = actions

export function cToBalance(data) {
  return request({
    url: '/api/users/i/c_flow2balance',
    options: {
      method: 'POST',
      body: data
    },
    isLoading,
    loadError: setError,
    dataLoaded: setTransfer,
    afterSuccess: profile
  })
}
