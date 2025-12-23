/**
 * 优惠活动
 */

import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { makeFilters } from '../utils/utils'
import CONFIG from 'config'

const initialState = {
  loading: true,
  listLoading: true,
  error: null,
  data: [],
  discount_data: {},
  job_progress: {},
  check_state: {
    ENERGY: {
      stake_times: 0 //可换取的能量质押次数
    },
    BANDWIDTH: {
      stake_times: 0 //可换取的带宽质押次数
    },
    u_times: 0, // 当前U投注次数
    t_times: 0 // 当前T投注次数
  },
  betAddress: ''
}

const s = createSlice({
  name: 'discount',
  initialState,
  reducers: {
    setCheckState: (state, action) => {
      state.check_state = action.payload.data
    },
    clearCheckState: state => {
      state.check_state = {}
    },
    isLoading: (state, action) => {
      state.loading = action.payload
    },
    isListLoading: (state, action) => {
      console.log('set listLoading:', action.payload)
      state.listLoading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    setDiscounts: (state, action) => {
      const arr = action.payload.data || []
      state.data = arr.filter(s => s.name !== '总代流水活动')
    },
    setJobProgress: (state, action) => {
      state.job_progress = action.payload?.data || {}
    },
    setDiscountData: (state, action) => {
      const { data, job_name, storage_name } = action.payload

      if (storage_name) {
        state.discount_data = {
          ...state.discount_data,
          [storage_name]: data || {}
        }
        return
      }
      state.discount_data = {
        ...state.discount_data,
        [job_name]: data || {}
      }
    },
    setBetAddress: (state, action) => {
      state.betAddress = action.payload
    }
  }
})

const { actions, reducer } = s
export default reducer
export const {
  isLoading,
  isListLoading,
  setDiscounts,
  setError,
  setCheckState,
  clearCheckState,
  setJobProgress,
  setDiscountData,
  setBetAddress
} = actions

export const fetchDiscounts = () => {
  const page = 1,
    limit = 100,
    filters = {}
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/jobs?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded: setDiscounts
  })
}
export const fetchSitesJjobs = () => {
  const page = 1,
    limit = 100,
    filters = {}
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/sites/jobs/${
      window.location.host.startsWith('localhost')
        ? CONFIG.site_dev_host
        : window.location.hostname
    }?${qs}`,
    loadError: setError,
    isLoading: isListLoading,

    dataLoaded: setDiscounts
  })
}

// 检查活动状态
export function checkJob(job_id, address) {
  const prams = {}
  if (address) prams.address = address
  return request({
    url: `/api/jobs/check/${job_id}`,
    options: {
      body: prams,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    dataLoaded: setCheckState
  })
}
// 检查活动状态
export function progressJob() {
  return request({
    url: `/api/jobs/progress`,
    isLoading,
    loadError: setError,
    dataLoaded: setJobProgress
  })
}
// 参与领取手续费活动
export function joinCollectCommissionJob(job_id, apply_type, address) {
  const prams = {
    job_id
  }
  if (address) prams.address = address
  return request({
    url: `/api/jobs/apply/${job_id}?apply_type=${apply_type}`,
    options: {
      body: prams,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })
}

export function joinJob(job_id, address, amount) {
  const prams = {
    job_id
  }
  if (address) prams.address = address
  if (amount) prams.amount = amount
  return request({
    url: amount
      ? `/api/jobs/apply/${job_id}?amount=${amount}`
      : `/api/jobs/apply/${job_id}`,
    options: {
      body: prams,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })
}

export function joinYzJob({ address, pay_address }) {
  return request({
    url: `/api/jobs/v2/apply/yz`,
    options: {
      body: {
        address,
        pay_address
      },
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })
}
// 周排行榜
export function getDiscountData({ job_name, storage_name, ...props }) {
  const qs = makeFilters({ filters: props })

  return request({
    url: `/api/jobs/${job_name}?${qs}`,
    isLoading,
    loadError: setError,
    dataLoaded: data =>
      setDiscountData({ data: data.data, job_name, storage_name })
  })
}

// 排列35数据-开奖数据
export function getPl35LotteryLogs({ page = 1, limit = 30 }) {
  return request({
    url: `/api/pl35_lottery_logs?page=${page}&limit=${limit}`,
    isLoading,
    loadError: setError
  })
}

// 排列35数据-彩票数据
export function getPl35LotteryLogsActivity({
  filters = {},
  page = 1,
  limit = 100
}) {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/pl35_lottery_logs/activity?${qs}`,
    isLoading,
    loadError: setError
  })
}

// 排列35数据-统计每日用户充值金额
export function getRechargesCount({ filters }) {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/recharges/count?${qs}`,
    isLoading,
    loadError: setError
  })
}
