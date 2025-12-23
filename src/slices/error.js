/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 全局错误提示
 */

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  visible: false,
  code: null,
  status: null,
  type: null,
  message: null,
  payload: null
}

const errorSlice = createSlice({
  name: 'error',
  initialState,
  reducers: {
    setError: (state, action) => {
      return { visible: true, ...action.payload }
    },
    setAPIError: (state, action) => {
      return { visible: true, ...action.payload }
    },
    clearError: (state, action) => {
      return initialState
    }
  }
})

const { actions, reducer } = errorSlice
export const { setAPIError, setError, clearError } = actions
export default reducer
