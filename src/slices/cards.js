import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { FAIT_INFO } from 'enum'
import { loadState } from 'storage/localStorage'
import { groupArray } from '../utils/utils'
import { profile, setCardDetail } from 'slices/user'
import store from 'store'

const initialState = {
  loading: false,
  error: null,
  loaded: false,
  data: [],
  cards: [],
  bindBankCards: [], // 绑定的银行卡
  notBoundCount: Object.keys(FAIT_INFO).length,
  cards_confirmed: false,
  cardFilters: []
}

const s = createSlice({
  name: 'cards',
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
    setCards: (state, action) => {
      const preloadedState = loadState()
      const user = preloadedState?.user || {}
      const channelList = preloadedState?.channel?.channelList || []
      const channelsOpenArr = channelList.map(s => s.name)
      const cards = action.payload.data || []

      const cardsGroups = groupArray(cards, 'name')
      const cardsBoundMap = cardsGroups.reduce(
        (pre, cur) => ({
          ...pre,
          [cur.name]: cur
        }),
        {}
      )

      const list = Object.values(FAIT_INFO)
        .map(s => {
          const matchedChannel = channelList.find(i => i.name === s.name)
          return {
            ...(cardsBoundMap[s.name] || {}),
            ...s,
            // ...matchedChannel, // 注释这里，要不会导致绑定的账户显示问题
            confirmed: s.name in cardsBoundMap,
            can_transfer: matchedChannel?.can_transfer || false,
            gateway_name: matchedChannel?.gateway_name || '',
            can_withdrawal: matchedChannel?.can_withdrawal,
            can_recharge: matchedChannel?.can_recharge,
            w: matchedChannel?.w || 0
          }
        })
        .filter(s => channelsOpenArr.includes(s.name))
      const notBoundCount = list.length - cards.length
      const statices = [
        {
          alias: 'TRC20地址',
          can_withdrawal: true,
          confirmed: Boolean(user.address),
          address_confirmed: Boolean(user.address_confirmed),
          name: 'TRC20',
          rate: 1,
          unit: 'TRC20地址',
          account: user.address || '',
          items: [
            {
              alias: 'TRC20地址',
              can_withdrawal: true,
              confirmed: Boolean(user.address),
              address_confirmed: Boolean(user.address_confirmed),
              name: 'TRC20',
              rate: 1,
              unit: 'TRC20地址',
              account: user.address || ''
            }
          ]
        }
      ]
      state.cards = [...statices, ...list]
      state.bindBankCards = cards.filter(i => i.name === 'bank')
      state.notBoundCount = notBoundCount
      state.cards_confirmed = notBoundCount === 0
      state.cardFilters = list
        .filter(i => i.can_transfer)
        .filter(i =>
          ['alipay', 'kkpay', 'bopay', 'gopay', 'topay', 'okpay'].includes(
            i.name
          )
        )
    }
  }
})
const { actions, reducer } = s
export default reducer
export const { isLoading, setError, clearError, setCards } = actions

export const getCards = () => {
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
    url: '/api/cards',
    loadError: setError,
    isLoading,
    dataLoaded: setCards
  })
}

export const addCard = (params = {}) => {
  return request({
    url: '/api/cards',
    options: {
      body: params,
      method: 'POST'
    },
    loadError: setError,
    isLoading,
    afterSuccess: getCards,
    finshedSuccess: profile
  })
}

// 修改卡片
export const editCard = (params = {}) => {
  return request({
    url: '/api/cards/update',
    options: {
      body: params,
      method: 'POST'
    },
    loadError: setError,
    isLoading,
    afterSuccess: getCards
  })
}

export const delCard = (params = {}) => {
  return request({
    url: '/api/cards/del',
    options: {
      body: params,
      method: 'POST'
    },
    loadError: setError,
    isLoading,
    afterSuccess: getCards
  })
}

// 获取卡片详情
export function getCardDetail(data) {
  return request({
    url: '/api/cards/info',
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    dataLoaded: setCardDetail
  })
}
