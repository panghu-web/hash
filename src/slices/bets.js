/**
 * 资金明细
 */

import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { makeFilters } from '../utils/utils'

const initialState = {
  loading: false,
  error: null,
  data: [],
  count: 0,
  betRecordData: {} //用于投注记录再下一注的数据存储
}

const s = createSlice({
  name: 'bets',
  initialState,
  reducers: {
    isLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    setBets: (state, action) => {
      state.data = action.payload.data
    },
    setBetRecordData: (state, action) => {
      state.betRecordData = action.payload.data
    }
  }
})

const { actions, reducer } = s
export default reducer
export const { isLoading, setBets, setError } = actions

export const fetchBets = ({ page = 1, limit = 10, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    // url: `/api/users/i/bets?${qs}`,
    url: `/user_bets/?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded: setBets
  })
}

//7.1 按游戏统计注单
export const fetchUserBetGames = ({ page = 1, limit = 20, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/user_bet_games?${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchUserTeamBetGames = ({ page = 1, limit = 20, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/user_bet_games/team?${qs}`,
    loadError: setError,
    isLoading
  })
}

//7.2 按日期币种统计
export const fetchUserBetGamesTotal = ({ filters }) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/user_bet_games/total?${qs}`,
    loadError: setError,
    isLoading
  })
}

export const fetchUserTeamBetGamesTotal = ({ filters }) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/user_bet_games/total/team?${qs}`,
    loadError: setError,
    isLoading
  })
}
