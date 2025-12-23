/**
 * 钱包store
 *
 * 包含中心钱包，各平台账户余额查询
 */

import { /*createSelector,*/ createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { wallet } from '../data/wallet.json'
import { API_WALLETS, API_GAME_TRANSFER } from '../constants'
import { CURRENCY_INIT } from 'enum'

const initialState = {
  visible: false,
  bonus: 0,
  available_balance: 0, // 可用余额 == 中心钱包
  credits: 0,
  balance: 0,
  loading: false,
  error: null,
  allBalance: 0, //总资产  平台资金 + 中心钱包
  currency: localStorage.getItem('CURRENCY') || '0',
  initialCurrency: CURRENCY_INIT[localStorage.getItem('CURRENCY') || '0'], // 排除固率钱包币种
  walletType: localStorage.getItem('WALLET_TYPE') || 'balance', // 'balance' | 'fixed' - 余额钱包 | 固率钱包
  sortBy: wallet.map(x => x.platform),
  // 所有钱包数据
  data: wallet.reduce((acc, x) => {
    acc[x.platform] = x
    return acc
  }, {})
}

/**
 * 我的钱包
 */
// export const myWallet = createSelector(['sortBy', 'data'], (sortBy, data) =>
//   sortBy.map(key => data[key]).filter(s => Boolean(s))
// )

const normalize = balance => (Number(balance) ? balance : '0')

const s = createSlice({
  name: 'wallet',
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
    setWallets: (state, action) => {
      action.payload.data.forEach(p => {
        if (p.platform === '') {
          state.balance = normalize(p.result)
          state.available_balance = normalize(p.result)
        } else if (state.data[p.platform]) {
          state.data[p.platform].live = true
          state.data[p.platform].balance = normalize(p.result)
        }
      })
      //计算总资产
      let num = 0
      let i
      for (i in state.data) {
        if (state.data[i].balance) {
          num += Number(state.data[i].balance)
        }
      }
      state.allBalance = (Number(num) + Number(state.balance * 1)).toFixed(2)
      //刷新data数据
      const data = JSON.parse(JSON.stringify(state.data))
      Object.keys(data).map(s => {
        if (!data[s].live) {
          delete data[s]
        }
        return null
      })
      state.data = data
    },
    setWallet: (state, action) => {
      const { platform, result } = action.payload
      state.data[platform] = normalize(result)
    },
    setBalance: (state, action) => {
      const { balance, credits, bonus, available_balance } = action.payload.data
      state.available_balance = available_balance
      state.balance = balance
      state.credits = credits
      state.bonus = bonus
    },
    sort: (state, action) => {
      // const { sortBy, data } = state
      // state.sortBy = sortBy
      //   .sort(
      //     (a, b) => Number(data[a].balance || 0) - Number(data[b].balance || 0)
      //   )
      //   .reverse()
    },
    setCurrency: (state, action) => {
      state.currency = action.payload
      state.initialCurrency = CURRENCY_INIT[action.payload || '0']
      localStorage.setItem('CURRENCY', action.payload)
    },
    setWalletType: (state, action) => {
      state.walletType = action.payload
      localStorage.setItem('WALLET_TYPE', action.payload)
    }
  }
})

const { actions, reducer } = s
export default reducer
export const {
  isLoading,
  setWallet,
  setBalance,
  setWallets,
  setError,
  sort,
  clearError,
  setCurrency,
  setWalletType
} = actions

/**
 * 获取所有钱包余额
 * @returns {action}
 */
export const fetchWallets = () =>
  request({
    url: API_WALLETS,
    isLoading,
    dataLoaded: setWallets,
    afterSuccess: sort
  })

/**
 * 获取某平台下的会员余额
 * @param {platform} 平台名称
 * @returns {Function}
 */
export const fetchWallet = ({ platform }) =>
  request({
    url: `${API_WALLETS}/${platform}`,
    isLoading,
    loadError: setError,
    dataLoaded: setWallet,
    afterSuccess: sort
  })

/**
 * 获取账户余额
 * @returns {action}
 */
export const fetchBalance = () =>
  request({
    url: API_GAME_TRANSFER.balance,
    isLoading,
    loadError: setError,
    dataLoaded: setBalance
  })
