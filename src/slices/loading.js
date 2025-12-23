/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 加载状态
 */

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  hide: true,
  text: ''
}

const loadingSlice = createSlice({
  name: 'loading',
  initialState,
  reducers: {
    show: (state, action) => {
      state.hide = false
    },
    hide: (state, action) => {
      state.hide = true
    },
    toggle: (state, action) => {
      state.hide = !state.hide
    },
    showLoading: (state, action) => {
      state.hide = !action.payload
    }
  }
})

const { actions, reducer } = loadingSlice
export const { show, hide, toggle, showLoading } = actions
export default reducer
