/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 窗口状态
 */

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: {},
  opened: false,
  loading: false,
  url: null,
  error: null
}

const windowSlice = createSlice({
  name: 'window',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    openWindow: (state, action) => {
      state.opened = true
      state.url = action.payload.url
      state.data = action.payload
    },
    closeWindow: (state, action) => {
      return initialState
    }
  }
})

const { actions, reducer } = windowSlice
export const { openWindow, closeWindow, setLoading } = actions
export default reducer
