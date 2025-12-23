import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { makeFilters } from '../utils/utils'
import { profile } from 'slices/user'
const initialState = {
  loading: false,
  withdrawalLoading: false,
  error: null,
  data: '',
  flowData: {}, // 打码量
  resultData: {}, // 提现接口返回
  withdrawalStatus: 'form',
  min_withdrawal_amount: 0,
  min_trx_withdraw_amount: 0,
  min_cny_withdraw_amount: 0,
  balance_limit_1: 0,
  balance_limit_1_cny: 0,
  balance_limit_1_trx: 0
}

const s = createSlice({
  name: 'withdrawal',
  initialState,
  reducers: {
    isLoading: (state, action) => {
      state.loading = action.payload
    },
    isWithdrawalLoading: (state, action) => {
      state.withdrawalLoading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    setWithdrawal: (state, action) => {
      state.data = action.payload
    },
    setWithdrawalsLimit: (state, action) => {
      const {
        min_withdrawal_amount,
        min_trx_withdraw_amount,
        min_cny_withdraw_amount,
        balance_limit_1,
        balance_limit_1_cny,
        balance_limit_1_trx
      } = action.payload
      state.min_withdrawal_amount = min_withdrawal_amount
      state.min_trx_withdraw_amount = min_trx_withdraw_amount
      state.min_cny_withdraw_amount = min_cny_withdraw_amount
      state.balance_limit_1 = balance_limit_1
      state.balance_limit_1_cny = balance_limit_1_cny
      state.balance_limit_1_trx = balance_limit_1_trx
    },
    setFlowData: (state, action) => {
      state.flowData = action.payload
    },
    setResultData: (state, action) => {
      state.resultData = action.payload
    },
    setWithdrawalStatus: (state, action) => {
      state.withdrawalStatus = action.payload
    }
  }
})
const { actions, reducer } = s
export default reducer
export const {
  isLoading,
  isWithdrawalLoading,
  setWithdrawal,
  setUsdtWithdrawal,
  setError,
  setWithdrawalsLimit,
  setFlowData,
  setResultData,
  setWithdrawalStatus,
  setFeesData
} = actions

export function withdrawal(data) {
  return request({
    url: '/api/withdrawals',
    options: {
      method: 'POST',
      body: data
    },
    isLoading: isWithdrawalLoading,
    loadError: setError,
    dataLoaded: setWithdrawal,
    afterSuccess: profile
  })
}

export function withdrawalFast(data) {
  return request({
    url: '/api/withdrawals/i/fast',
    options: {
      method: 'POST',
      body: data
    },
    isLoading,
    loadError: setError
  })
}

export function withdrawalCancel(data) {
  return request({
    url: '/api/withdrawals/i/cancel',
    options: {
      method: 'POST',
      body: data
    },
    isLoading,
    loadError: setError
  })
}

//提款限额
export const fetchWithdrawalsLimit = () => {
  return request({
    url: '/api/withdrawals/limit',
    loadError: setError,
    isLoading,
    dataLoaded: setWithdrawalsLimit
  })
}

//提款记录
export const fetchWithdrawalsList = ({ page = 1, limit = 10, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/withdrawals?${qs}`,
    loadError: setError,
    isLoading
    // dataLoaded: setWithdrawalsList
  })
}

//资金记录
export const fetchAccountLogs = ({ page = 1, limit = 10, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/account_logs?${qs}`,
    loadError: setError,
    isLoading
  })
}

//资金记录
export const fetchAccountTeamLogs = ({ page = 1, limit = 10, filters }) => {
  const { t_type = '' } = filters
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/account_logs${t_type === 'team' ? '/team_details' : ''}?${qs}`,
    loadError: setError,
    isLoading
  })
}

//资金记录
export const fetchExchangeTeamLogs = ({ page = 1, limit = 10, filters }) => {
  const { t_type = '' } = filters
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/exchange/log${t_type === 'team' ? '/team' : ''}?${qs}`,
    loadError: setError,
    isLoading
  })
}

//资金记录
export const fetchExchangeTransferLogs = ({
  page = 1,
  limit = 10,
  filters
}) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/exchange/transfer/log/?${qs}`,
    loadError: setError,
    isLoading
  })
}

// 提款打码量
export const fetchWithdrawalsFlow = currency => {
  return request({
    url: `/api/withdrawals/i/flow?filters={"currency": ${currency}}`,
    loadError: setError,
    isLoading,
    dataLoaded: setFlowData
  })
}

// 我的打码量明细（按游戏）
export const fetchWithdrawalsFlowByGame = ({
  page = 1,
  limit = 10,
  filters
}) => {
  filters = {
    currency: filters.currency ? Number(filters.currency) : filters.currency
  }
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/withdrawals/i/flow/detail?${qs}`,
    loadError: setError,
    isLoading
  })
}

// 获取提现详情
export const fetchWithdrawalsDetail = order_no => {
  const filters = { order_no }
  const qs = makeFilters({ filters })
  return request({
    url: `/api/withdrawals/info?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded: setResultData
  })
}

// 获取当前用户提款手续费
export const fetchHandleFee = ({ w_type = '', amount = '' }) => {
  return request({
    url: `/api/withdrawals/i/handling_fee?w_type=${w_type}${amount ? `&amount=${amount}` : ''}`,
    loadError: setError,
    isLoading
  })
}
