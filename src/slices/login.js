/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 登陆状态
 */

import { createSlice } from '@reduxjs/toolkit'
import { loginUser, profile } from './user'
import request from '../utils/request'
import { PLATFORM_ID } from '../constants'
import queryString from 'query-string'
const registerExtra = { u_plat: PLATFORM_ID }

const initialState = {
  visible: false,
  loading: false,
  username: '',
  password: '',
  error: null,
  captcha: null,
  // 默认是true，因为需要等待获取加密appid
  isDataLoading: true
}

const s = createSlice({
  name: 'login',
  initialState,
  reducers: {
    showLogin: (state, action) => {
      state.visible = true
    },
    setLoginInfo: (state, action) => {
      const { username, password } = action.payload
      state.username = username
      state.password = password
    },
    loginSuccess: (state, action) => {
      return initialState
    },
    loadError: (state, action) => {
      state.error = action.payload
    },
    clearError: (state, action) => {
      state.error = null
    },
    hideLogin: (state, action) => {
      state.visible = false
    },
    isLoading: (state, action) => {
      state.loading = action.payload
    },
    setCaptchaImg: (state, action) => {
      state.captchaImg = action.payload.data
      state.captchaType = action.payload.type
    },
    setEncryptedAppId: (state, action) => {
      state.captcha = action.payload.data.captcha
    },
    // 加载登录数据前的loading
    isDataLoading: (state, action) => {
      state.isDataLoading = action.payload
    }
  }
})

const { actions, reducer } = s
export const {
  showLogin,
  hideLogin,
  isLoading,
  loginSuccess,
  setLoginInfo,
  clearError,
  loadError,
  setCaptchaImg,
  setEncryptedAppId,
  isDataLoading
} = actions
export default reducer

/**
 * 手机号码+验证码登陆
 *
 * 兼容处理 telephone 参数， 优先使用 telephone
 * @param body {telephone, code}
 * @returns {Function}
 */
export const loginPhone = ({ telephone, phone, code }) =>
  request({
    url: '/auth/login/q',
    options: {
      body: { telephone: telephone || phone, code, ...registerExtra },
      method: 'POST'
    },
    isLoading,
    dataLoaded: loginUser,
    loadError,
    afterSuccess: loginUser
  })

/**
 * 登陆请求
 * @param body {username, password}
 * @returns {Function}
 */
export const login = body =>
  request({
    url: '/auth/login',
    options: {
      body: body,
      method: 'POST'
    },
    isLoading,
    dataLoaded: loginUser,
    loadError,
    afterSuccess: loginUser
  })

export const fetchCaptchaImg = body =>
  request({
    url: '/auth/captcha',
    dataLoaded: setCaptchaImg,
    loadError
  })

export const fetchCaptchaVerif = ({ ticket, randstr }) =>
  request({
    url: `/auth/captcha/verify?ticket=${ticket}&rand_str=${randstr}`,
    isLoading,
    loadError
  })

export const tgLogin = data => {
  const qs = queryString.stringify(data)
  return request({
    url: `/auth/tg/login?${qs}`,
    isLoading,
    dataLoaded: loginUser,
    afterSuccess: loginUser
  })
}

export const bindTg = data => {
  const qs = queryString.stringify(data)
  return request({
    url: `/api/users/i/tg/bind?${qs}`,
    isLoading,
    loadError,
    afterSuccess: profile
  })
}

// 三无账号
export const securityLogin = ({ wp_password1, new_password1, ...v }) =>
  request({
    url: '/auth/login/security',
    options: {
      body: v,
      method: 'POST'
    },
    isLoading,
    dataLoaded: loginUser,
    loadError,
    afterSuccess: loginUser
  })
// 包含某一项的账号
export const securityLoginWithOneItem = ({ ...v }) =>
  request({
    url: '/auth/except/city/login',
    options: {
      body: v,
      method: 'POST'
    },
    isLoading,
    dataLoaded: loginUser,
    loadError,
    afterSuccess: loginUser
  })
export const securityReset = ({ ...v }) =>
  request({
    url: '/auth/security/reset',
    options: {
      body: v,
      method: 'POST'
    },
    isLoading,
    dataLoaded: loginUser,
    loadError,
    afterSuccess: loginUser
  })

export const getEncryptedAppId = (body = {}) =>
  request({
    url: '/auth/app_id',
    loadError,
    isLoading: isDataLoading,
    dataLoaded: setEncryptedAppId
  })
