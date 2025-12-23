import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { makeFilters } from '../utils/utils'
import { profile } from 'slices/user'
import { getCards } from 'slices/cards'

const initialState = {
  loading: false,
  rechargeLoading: false,
  recharge: {},
  update: null,
  error: null,
  address: '',
  bopayData: {
    balance: 0,
    address: '',
    url: ''
  },
  kkpayData: {
    balance: 0,
    address: '',
    url: ''
  },
  transferAmount: null
}

const rechargeSlice = createSlice({
  name: 'recharge',
  initialState,
  reducers: {
    isLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    clearError: (state, action) => {
      state.error = null
    },
    setAddress: (state, action) => {
      state.address = action.payload.data?.address
    },
    setBopayData: (state, action) => {
      state.bopayData = { ...state.bopayData, ...action.payload }
    },
    setKkpayData: (state, action) => {
      state.kkpayData = { ...state.kkpayData, ...action.payload }
    },
    setRecharge: (state, action) => {
      state.recharge = action.payload || {}
    },
    updateRecharge: (state, action) => {
      state.recharge = { ...state.recharge, ...action.payload }
    },
    isRechargeLoading: (state, action) => {
      state.rechargeLoading = action.payload
    },
    clearRecharge: (state, action) => {
      state.recharge = {
        ...initialState
      }
    },
    setTransferAmount: (state, action) => {
      state.transferAmount = action.payload
    }
  }
})

const { actions, reducer } = rechargeSlice
export default reducer

export const {
  isLoading,
  isRechargeLoading,
  setError,
  clearError,
  setAddress,
  setBopayData,
  setKkpayData,
  setRecharge,
  updateRecharge,
  clearRecharge,
  setTransferAmount
} = actions

//获取U和T充值地址
export const fetchRechargeAddress = (body = {}) =>
  request({
    url: '/api/e_charges/i',
    options: {
      body,
      method: 'POST'
    },
    beforeFetch: clearError,
    isLoading: isLoading,
    dataLoaded: setAddress,
    loadError: setError
  })

// 充提记录(个人)
export const fetchRechargeLog = ({ page = 1, limit = 10, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/recharges?${qs}`,
    loadError: setError,
    isLoading
  })
}
// 充提记录(团队)
export const fetchRechargeTeamLog = ({ page = 1, limit = 10, filters }) => {
  const { t_type = '' } = filters
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/recharges${t_type === 'team' ? '/team' : ''}?${qs}`,
    loadError: setError,
    isLoading
  })
}
// 获取bopay余额
export const fetchBopayInfo = () =>
  request({
    url: `/api/recharges/bopay/balance`,
    isLoading,
    dataLoaded: setBopayData
  })
// 获取k-plus余额
export const fetchkkpayInfo = data =>
  request({
    url: `/api/recharges/kkpay/balance`,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    dataLoaded: setKkpayData
  })

export const fetchPostBopayBuyUrl = data =>
  request({
    url: `/api/recharges/bopay/lobby_url`,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    dataLoaded: setBopayData
  })

export const fetchBopayBuyUrl = data =>
  request({
    url: `/api/recharges/bopay/lobby_url`,
    isLoading,
    dataLoaded: setBopayData
  })

export const fetchKkpayBuyUrl = data =>
  request({
    url: `/api/recharges/kkpay/lobby_url`,
    isLoading,
    dataLoaded: setKkpayData
  })

export const deposit = body =>
  request({
    url: '/api/recharges',
    options: {
      body,
      method: 'POST'
    },
    beforeFetch: clearError,
    isLoading: isRechargeLoading,
    dataLoaded: setRecharge,
    loadError: setError,
    afterSuccess: profile,
    finshedSuccess: getCards
  })

export const cancelRecharge = id =>
  request({
    url: `/api/recharges/cancel/${id}`,
    options: {
      body: {},
      method: 'POST'
    },
    beforeFetch: clearError,
    loadError: setError,
    isLoading: isRechargeLoading
  })

export const quickRechargeKkpay = data =>
  request({
    url: `/api/recharges/kkpay/quick_recharge`,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading
  })
