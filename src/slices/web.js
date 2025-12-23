import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { APP_NAME } from '../constants'
// import { profile } from './user'

const initialState = {
  loading: false,
  error: null,
  data: [],
  loaded: false,
  gameStatisticsMap: {}
}

const s = createSlice({
  name: 'web',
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
    setGameStatistics: (state, action) => {
      const aliasMap = {
        和值单双: ['幸运单双'],
        牛牛: ['牛牛玩法'],
        '1分彩': ['一分彩尾数单双', '哈希一分彩'],
        '3分彩': ['三分彩尾数单双'],
        '5分彩': ['五分彩尾数单双'],
        tron_3s_latest_long_dragon: ['波场3秒彩'],
        tron_6s_latest_banker_player: ['波场6秒彩', '6秒哈希'],
        tron_9s_latest_odd_even: ['9秒哈希'],
        tron_15s_latest_odd_even: ['15秒哈希'],
        tron_30s_latest_odd_even: ['30秒哈希']
      }
      const {
        lottery_statistics = {},
        long_dragon_statistics = {},
        tron_3s_latest_long_dragon,
        tron_6s_latest_banker_player,
        tron_9s_latest_odd_even = {},
        tron_15s_latest_odd_even = {},
        tron_30s_latest_odd_even = {}
      } = action.payload?.data
      const allStatistics = {
        ...lottery_statistics,
        ...long_dragon_statistics,
        tron_3s_latest_long_dragon,
        tron_6s_latest_banker_player,
        tron_9s_latest_odd_even,
        tron_15s_latest_odd_even,
        tron_30s_latest_odd_even
      }

      state.gameStatisticsMap = Object.keys(allStatistics).reduce(
        (pre, cur) => {
          const _alias = aliasMap[cur]
          return {
            ...pre,
            ...(_alias
              ? _alias.reduce(
                  (p, c) => ({
                    ...p,
                    [c]: allStatistics[cur]
                  }),
                  {}
                )
              : { [cur]: allStatistics[cur] })
          }
        },
        {}
      )
    }
  }
})
const { actions, reducer } = s
export default reducer
export const { isLoading, setError, clearError, setGameStatistics } = actions

//2.1 手动下注
export const manualBet = (params = {}) => {
  return request({
    url: '/api/web_bets',
    options: {
      body: { auto_type: APP_NAME, ...params },
      method: 'POST'
    },
    loadError: setError,
    isLoading
    // afterSuccess: profile
  })
}
// 2.1 手动批量下注
export const manualBatchBet = (params = {}) => {
  const body = {
    bets: params.bets.map(bet => ({
      ...bet,
      auto_type: APP_NAME
    }))
  }

  return request({
    url: '/api/web_bets/batch',
    options: {
      body,
      method: 'POST'
    },
    loadError: setError,
    isLoading
  })
}

//入口滚动统计日志
export const fetGameStatistics = () => {
  return request({
    url: `/api/game_statistics/all`,
    loadError: setError,
    isLoading,
    dataLoaded: setGameStatistics
  })
}
