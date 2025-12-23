/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 用户状态
 */

import { createSlice } from '@reduxjs/toolkit'
import { defaultLanguage, changeLanguage } from 'i18n'
import request from '../utils/request'
import { formatDateTime } from 'utils'
import store from '../store'
const initialState = {
  isAuthenticated: false,
  is_temp_pwd_user: false,
  token: '',
  username: '',
  t_username: null,
  t_id: null,
  token_type: '',
  address: '',
  address_detail: '',
  agent_code: '',
  email: '',
  email_confirmed: false,
  last_login_at: '',
  last_login_ip: '',
  wp_confirmed: false,
  account: {
    balance: 0,
    balance_cny: 0,
    balance_trx: 0,
    available_balance: 0,
    available_balance_trx: 0
  },
  account_c: {
    self_flow_balance: 0,
    self_flow_balance_trx: 0,
    self_flow_balance_cny: 0,
    c_flow_balance: 0,
    c_flow_balance_trx: 0,
    c_flow_balance_cny: 0,
    flow_balance: 0,
    flow_balance_trx: 0,
    flow_balance_cny: 0,
    commission_balance: 0,
    commission_balance_trx: 0,
    commission_balance_cny: 0,
    real_flow_balance: 0,
    real_flow_balance_trx: 0,
    real_flow_balance_cny: 0
  },
  avatar_url: '',
  loading: false,
  refreshLoading: false,
  error: null,
  lang: defaultLanguage,
  security_question: '',
  security_reminder: '',
  transfer_conf: {
    max_amount: 0, // 单次最大金额U
    day_max_amount: 0, // 每日最大金额U
    max_amount_trx: 0, // 单次最大金额T
    day_max_amount_trx: 0, //每日最大金额T
    max_amount_cny: 0, // 单次最大金额C
    day_max_amount_cny: 0, // 每日最大金额C
    min_flow: 1, // 最小设置的流水倍数
    max_flow: 1 // 最大设置的流水倍数
  },
  // 佣金转账
  commission_conf: {
    max_amount: 0, // 单次最大金额U
    day_max_amount: 0, // 每日最大金额U
    max_amount_trx: 0, // 单次最大金额T
    day_max_amount_trx: 0, //每日最大金额T
    max_amount_cny: 0, // 单次最大金额C
    day_max_amount_cny: 0, // 每日最大金额C
    min_flow: 1, // 最小设置的流水倍数
    max_flow: 1 // 最大设置的流水倍数
  },
  data_security_lock: {
    locked: false
  },
  card_details: {},
  country_code: ''
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setSettings: (state, action) => {
      state.settings = action.payload.data
    },
    isLoading: (state, action) => {
      state.loading = action.payload
    },
    refreshLoading: (state, action) => {
      state.refreshLoading = action.payload
    },
    setUser: (state, action) => {
      const data = action.payload || {}
      const { email_confirmed, verified_phone, two_factor_auth = {} } = data
      const securityBoundVerified = []
      let securityUnboundVerified = []
      if (verified_phone) {
        securityBoundVerified.push({
          value: 'phone',
          label: '手机验证',
          schemaList: { phone: '', phone_code: '' }
        })
      }
      if (email_confirmed) {
        securityBoundVerified.push({
          value: 'email',
          label: '邮箱验证',
          schemaList: { email: '', email_code: '' }
        })
      }
      if (two_factor_auth?.enabled_google) {
        securityBoundVerified.push({
          value: 'google',
          label: '谷歌验证',
          schemaList: { google_code: '' }
        })
      }
      if (
        !two_factor_auth?.enabled_google &&
        two_factor_auth?.enabled_security
      ) {
        // 谷歌验证未开启，密保已绑定
        securityBoundVerified.push({
          value: 'security',
          label: '密保验证',
          schemaList: { security_question: '', security_code: '' }
        })
      }
      if (
        !email_confirmed &&
        !verified_phone &&
        !two_factor_auth?.enabled_google &&
        !two_factor_auth?.enabled_security
      ) {
        securityUnboundVerified = [
          {
            value: 'phone',
            label: '手机验证',
            schemaList: { phone: '', phone_code: '' }
          },
          {
            value: 'email',
            label: '邮箱验证',
            schemaList: { email: '', email_code: '' }
          }
        ]
      }
      return {
        ...state,
        ...data,
        account_c: data?.account_c || {},
        ...data,
        // 强制去除风险地区校验
        security: { ...data?.security, is_dangerous: false } || {},
        phone_confirmed: data?.verified_phone || false,
        last_login_at: formatDateTime(data.last_login_at) || '',
        securityBoundVerifiedList: securityBoundVerified,
        securityUnboundVerifiedList: securityUnboundVerified
      }
    },
    updateProfile: (state, action) => {
      return { ...state, ...action.payload }
    },
    loginUser: (state, action) => {
      const data = action.payload.data
      return {
        ...state,
        isAuthenticated: true,
        account_c: data?.account_c || {},
        card_details: {},
        ...data
      }
    },
    setToken: (state, action) => {
      const data = action.payload || {}
      return {
        ...state,
        ...data,
        isAuthenticated: true,
        token: data.token,
        token_type: 'Bearer'
      }
    },
    clearUser: (state, action) => {
      return {
        ...initialState,
        username: '当前未登录',
        email: '当前未登录',
        avatar_url: state.avatar_url,
        lang: state.lang,
        card_details: {}
      }
    },
    clearError: (state, action) => {
      state.error = null
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    setAvatarUrl: (state, action) => {
      state.avatar_url = action.payload
    },
    setLang: (state, action) => {
      state.lang = action.payload
      changeLanguage(state.lang)
    },
    setMySecurityQuestion: (state, action) => {
      state.security_question = action.payload?.data?.security_question || ''
      state.security_reminder = action.payload?.data?.security_reminder || ''
    },
    setTransferConf: (state, action) => {
      state.transfer_conf = action.payload?.data || {}
    },
    setCommissionConf: (state, action) => {
      state.commission_conf = action.payload?.data || {}
    },
    setDataSecurityLock: (state, action) => {
      state.data_security_lock = action.payload?.data || {}
    },
    setAddressDetail: (state, action) => {
      state.address_detail = action.payload?.address || ''
    },
    setCardDetail: (state, action) => {
      const { id, account } = action.payload
      if (id && account) {
        state.card_details[id] = account
      }
    },
    resetCardDetails: state => {
      state.card_details = {}
    }
  }
})

const { actions, reducer } = userSlice
export const {
  setSettings,
  isLoading,
  refreshLoading,
  setUser,
  updateProfile,
  loginUser,
  clearUser,
  clearError,
  setError,
  setAvatarUrl,
  setMySecurityQuestion,
  setTransferConf,
  setCommissionConf,
  setDataSecurityLock,
  setLang,
  setAddressDetail,
  setCardDetail,
  resetCardDetails,
  setToken
} = actions
export default reducer

export function profile() {
  const state = store.getState()
  const { isAuthenticated } = state?.user

  if (!isAuthenticated) {
    return () => {
      return new Promise(resolve => {
        resolve(null)
      })
    }
  }
  return request({
    url: '/api/users/i/info',
    dataLoaded: setUser,
    isLoading: refreshLoading
  })
}
export function logout() {
  return request({
    url: '/auth/logout',
    beforeFetch: clearUser
  })
}
export function featchTransferVucher(data) {
  return request({
    url: '/api/reset_pws/transfer/info/v2',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })
}

export function featchTransferWpPure(params) {
  return request({
    url: `/api/reset_pws/pure/by/transfer/info?amount_type=${params.amount_type}`,
    isLoading,
    loadError: setError
  })
}

export function resetPws(data) {
  return request({
    url: '/api/reset_pws',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError
  })
}

export function resetPwsUsername(data) {
  return request({
    url: '/api/reset_pws/no_old_pass/v2/new_pass',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError
  })
}

export function resetPwsEmailConfirmed(data) {
  return request({
    url: '/api/reset_pws/email_confirmed',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError
  })
}

export function resetPwsTransfer(data) {
  return request({
    url: '/api/reset_pws/transfer/info/v2',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError
  })
}

export function checkTransferAdress(data) {
  const requestData = {
    url: '/api/reset_pws/no_old_pass/v2',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError,
    afterSuccess: profile
  }
  if (data?.unLogin) {
    delete requestData.afterSuccess
  }
  return request(requestData)
}
// 修改登录密码 （有绑定地址， 第二步）
export function checkTransferAdressPure(data) {
  return request({
    url: '/api/reset_pws/pure/by/transfer/verify',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError,
    afterSuccess: profile
  })
}

export function sendEmailCode(data) {
  return request({
    url: '/api/users/i/send/email',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError
  })
}

export function noLoginSendEmailCode(data) {
  return request({
    url: '/api/users/i/no_login/send/email',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError
  })
}

export function bindEmail(data) {
  return request({
    url: '/api/users/i/bind/email',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })
}
// 修改邮箱
export function updateEmail(data) {
  return request({
    url: '/api/users/i/update/email',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,

    loadError: setError,
    afterSuccess: profile
  })
}
export function resetPwsEmailCode(data) {
  return request({
    url: '/api/reset_pws/email_code',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError
  })
}
// 修改登录密码（无密码登录修改密码， 已使用地址绑定了机器人）
export function resetPwsPure(data) {
  return request({
    url: '/api/reset_pws/pure',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError
  })
}
// 修改登录密码 （3无账号， 凭旧密码修改）
export function resetPwsPureByold(data) {
  return request({
    url: '/api/reset_pws/pure/by/old',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError
  })
}

// 修改登录密码 （有设定资金密码）
export function resetPwsPureBywp(data) {
  return request({
    url: '/api/reset_pws/pure/by/wp',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError
  })
}

// 修改登录密码 （有绑定邮箱）
export function resetPwsPureByemail(data) {
  return request({
    url: '/api/reset_pws/pure/by/email',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError
  })
}

// 修改登录密码 （有绑定地址）
export function resetPwsPureBytransfer(data) {
  return request({
    url: '/api/reset_pws/pure/by/transfer',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError
  })
}

export function userSettings(data) {
  return request({
    url: '/api/users/i/settings',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })
}

export function bindAddress(data) {
  return request({
    url: '/api/users/bind/address',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })
}
export function updateAddress(data) {
  return request({
    url: '/api/users/update/address',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })
}
// 删除trc20地址
export function deleteAddress(data) {
  return request({
    url: '/api/users/address/del',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })
}

// 获取地址详情
export function getAddressDetail(data) {
  return request({
    url: '/api/users/address/info',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    dataLoaded: setAddressDetail
  })
}

export function setWpPass(data) {
  return request({
    url: '/api/users/wp_pass',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })
}

// 更新资金密码
export function updateWpPass(data) {
  return request({
    url: '/api/users/wp_pass/update',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })
}

export function featchTransferWpVucher(params) {
  return request({
    url: `/api/reset_pws/transfer/wp/info?p_type=${params.p_type}&amount_type=${params.amount_type}`,
    isLoading,
    loadError: setError
  })
}

export function resetWp(data) {
  return request({
    url: '/api/reset_pws/wp',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })
}

//5.22 获取验证金额和地址（ 注册和找回账户）
export function featchTransferVucherByAddress(data) {
  return request({
    url: '/auth/address/info',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })
}

export function checkTransferVucherByAddress(data) {
  const requestData = {
    url: '/auth/address/info/step2',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError,
    afterSuccess: profile
  }
  if (data?.unLogin) {
    delete requestData.afterSuccess
  }
  return request(requestData)
}

// 4.1 获取验证凭证 （获取后5分钟内验证有效)
export function featchTransferVerifyAddress(data) {
  return request({
    url: '/api/users/verify/address/info',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError
    // afterSuccess: profile
  })
}

// 4.2 验证绑定地址
export function checkTransferVerifyAddress(data) {
  return request({
    url: '/api/users/verify/address/info/step2',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError,
    afterSuccess: profile
  })
}

// 4.3 下一步绑定地址
export function checkTransferVerifyAddressPre(data) {
  return request({
    url: '/api/users/verify/address/pre',
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError
  })
}

//3.我的密保问题和提醒
export const fetchMySecurityQuestion = () =>
  request({
    url: `/api/users/i/security_question`,
    isLoading,
    loadError: setError,
    dataLoaded: setMySecurityQuestion
  })

// 4. 重置资金密码
export const securityResetWp = data =>
  request({
    url: `/api/users/i/security/reset/wp_password`,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })
// 5. 修改登录密码
export const securityChangePassword = data =>
  request({
    url: `/api/users/i/security/change/password`,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })

// 6. 找回登录密码(第一步)
export const securityResetPwdStep1 = data =>
  request({
    url: `/api/users/i/security/reset/password/step1?username=${data?.username}`,
    isLoading,
    loadError: setError
  })

// 7. 找回登录密码(第二步) 密保重置密码
export const securityResetPwdStep2 = data =>
  request({
    url: `/api/users/i/security/reset/password/step2`,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    },
    loadError: setError
  })

// 8. 修改密保(密保修改密保,第一步)
export function changeSecurityStep1(data) {
  return request({
    url: '/api/users/i/change/security/step1',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })
}
// 9. 修改密保(密保修改密保,第一步)
export function changeSecurityGoogleStep1(data) {
  return request({
    url: '/api/users/i/change/security/google/step1',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })
}

// 10. 修改密保(第二步, 密保和谷歌第二步相同)
export function changeSecurityStep2(data) {
  return request({
    url: '/api/users/i/change/security/step2',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: fetchMySecurityQuestion
  })
}

// 12. 找回用户名(第一步)
export const forgotUsernameStep1 = data =>
  request({
    url: `/auth/forgot/username/step1?address=${data?.address}`,
    isLoading,
    loadError: setError
  })

// 13. 找回用户名(第二步)
export const forgotUsernameStep2 = data =>
  request({
    url: `/auth/forgot/username/step2`,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })
//14. 找回用户名(第三步, 修改密码, 可不修改)
export const forgotUsernameStep3 = data =>
  request({
    url: `/auth/forgot/username/step3`,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })

export const fetchTransferConf = () =>
  request({
    url: `/api/users/i/transfer/conf`,
    isLoading,
    loadError: setError,
    dataLoaded: setTransferConf
  })
export const fetchCommissionConf = () =>
  request({
    url: `/api/users/i/transfer/commission/conf`,
    isLoading,
    loadError: setError,
    dataLoaded: setCommissionConf
  })

export const transferToUser = data =>
  request({
    url: '/api/users/i/transfer',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })
// 佣金转账
export const transferCommissionToUser = data =>
  request({
    url: '/api/users/i/transfer/commission',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })

// 发送验证码
export const SendCode = ({ data = {}, sendType = 'phone', isLogin = false }) =>
  request({
    url: `/api/users/i${isLogin ? '' : '/no_login'}/send/${sendType}`,
    options: {
      body: data,
      method: 'POST'
    }
    // isLoading,
    // loadError: setError
  })

//找回密码 -找回密码 第一步
export const forgotPasswordStep1 = data =>
  request({
    url: `/api/users/i/reset/password/step1?username=${data?.username}`,
    isLoading,
    loadError: setError
  })

//找回密码 -找回密码 第二步
export const forgotPasswordStep2 = data =>
  request({
    url: `/api/users/i/reset/password/step2`,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })

// 找回账号
export const forgotAccount = data =>
  request({
    url: `/api/users/find/account`,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })

// 实名认证
export const setRealName = data =>
  request({
    url: '/api/users/i/real_name',
    options: { body: data, method: 'POST' },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })

// 绑定手机
export function bindPhone(data) {
  return request({
    url: '/api/users/i/bind/phone',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })
}

// 修改手机
export function updatePhone(data) {
  return request({
    url: '/api/users/i/update/phone',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })
}

// 修改密码
export const updatePassword = data =>
  request({
    url: '/api/users/i/password/reset/password',
    options: { body: data, method: 'POST' },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })

// 设置密保
export function setSecurity(data) {
  return request({
    url: '/api/users/i/save/security',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: fetchMySecurityQuestion
  })
}
// 修改密保
export function updateSecurity(data) {
  return request({
    url: '/api/users/i/change/security',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: fetchMySecurityQuestion
  })
}

// 安全锁
export const setSecurityLock = data =>
  request({
    url: '/api/users/i/secure/update/lock',
    options: { body: data, method: 'POST' },
    isLoading,
    loadError: setError,
    afterSuccess: fetchDataSecurityLock
  })

// 数据安全锁状态
export const fetchDataSecurityLock = () =>
  request({
    url: '/api/users/i/secure/lock',
    isLoading,
    loadError: setError
    // dataLoaded: setDataSecurityLock
  })

// 安全锁设置前验证
export const checkSecurityLock = data =>
  request({
    url: '/api/users/i/tfa_key/security_google',
    options: { body: data, method: 'POST' },
    isLoading,
    loadError: setError
  })
