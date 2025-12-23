import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
// import { makeFilters } from '../utils/utils'
import { profile } from 'slices/user'
const initialState = {
  loading: false,
  securityLoading: false,
  error: null,
  data: {},
  qrData: {}
}

const s = createSlice({
  name: 'security',
  initialState,
  reducers: {
    isLoading: (state, action) => {
      state.loading = action.payload
    },
    issecurityLoading: (state, action) => {
      state.securityLoading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    setSecurity: (state, action) => {
      state.data = action.payload.data
    },
    setQrData: (state, action) => {
      state.qrData = action.payload.data
    }
  }
})
const { actions, reducer } = s
export default reducer
export const {
  isLoading,
  issecurityLoading,
  setSecurity,
  setQrData,
  setError
} = actions

// 获取谷歌验证器密钥
export const fetchGoogleqr = () => {
  return request({
    url: '/api/users/i/google/generate_qr',
    loadError: setError,
    isLoading,
    dataLoaded: setQrData
  })
}

// 绑定谷歌验证器
export function bindGoogleqr(data) {
  return request({
    url: '/api/users/i/google/bind',
    options: {
      method: 'POST',
      body: data
    },
    isLoading: issecurityLoading,
    loadError: setError,
    afterSuccess: profile
  })
}

// 解绑谷歌验证器
export function unbindGoogleqr(data) {
  return request({
    url: '/api/users/i/google/unbind',
    options: {
      method: 'POST',
      body: data
    },
    isLoading: issecurityLoading,
    loadError: setError,
    afterSuccess: profile
  })
}
// 更新谷歌验证器状态
export function updateGoogleSwitch(data) {
  return request({
    url: '/api/users/i/google/update',
    options: {
      method: 'POST',
      body: data
    },
    isLoading: issecurityLoading,
    loadError: setError,
    afterSuccess: profile
  })
}
// 修改谷歌验证器
export function googleChange(data) {
  return request({
    url: '/api/users/i/google/change',
    options: {
      method: 'POST',
      body: data
    },
    isLoading: issecurityLoading,
    loadError: setError,
    afterSuccess: profile
  })
}

// 安全验证
export function checkFundPassword(data) {
  return request({
    url: '/api/users/i/tfa_key',
    options: {
      method: 'POST',
      body: data
    },
    isLoading: issecurityLoading,
    loadError: setError
  })
}
