import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { loginUser } from './user'

const initialState = {
  visible: false,
  loading: false,
  error: null
}

const s = createSlice({
  name: 'register',
  initialState,
  reducers: {
    clearError: (state, action) => {
      state.error = null
    },
    setError: (state, action) => {
      state.error = { ...action.payload }
    },
    showRegister: (state, action) => {
      state.visible = action.payload
    },
    hideRegister: (state, action) => {
      state.visible = false
    },
    isLoading: (state, action) => {
      state.loading = action.payload
    }
  }
})

const { reducer, actions } = s
export const {
  showRegister,
  hideRegister,
  isLoading,
  setError,
  clearError
} = actions
export default reducer

/**
 * 快速注册，用户名+密码+手机号码
 * @param body
 * @returns {Function}
 */
export const register = body =>
  request({
    url: '/auth/register',
    options: {
      body: body,
      method: 'POST'
    },
    loadError: setError,
    isLoading,
    afterSuccess: loginUser
  })

  // 手机注册
  export const phoneRegister = body =>
  request({
    url: '/auth/register',
    options: {
      body: body,
      method: 'POST'
    },
    loadError: setError,
    isLoading,
    afterSuccess: loginUser
  })

// 邮箱注册
export const emailRegister = body =>
  request({
    url: '/auth/register',
    options: {
      body: body,
      method: 'POST'
    },
    loadError: setError,
    isLoading,
    afterSuccess: loginUser
  })
