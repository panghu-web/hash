import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { genGamingKey, makeFilters } from 'utils'
import { API_GAME_TYPE_KEY } from 'enum'
import { profile } from './user'

const initialState = {
  loading: false,
  error: null,
  gamingGamesMap: {},
  thirdGameHallMaintainsMap: {},
  thirdGameCollectsMap: {},
  AGIN: null,
  DBSport: null,
  everyTimeDraw:
    JSON.parse(window.localStorage.getItem('PRIZE_EXPLOSION_DATA')) || []
}

const s = createSlice({
  name: 'games',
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
    setGamingGames: (state, action) => {
      const data = action.payload.data || []
      state.gamingGamesMap = data.reduce(
        (pre, cur) => ({
          ...pre,
          [genGamingKey(cur)]: {
            ...cur,
            isApiGame: true,
            group_type: 'qkl_game',
            typeKey: API_GAME_TYPE_KEY[cur.name]
          }
        }),
        {}
      )
    },
    setThirdGameHallMaintains: (state, action) => {
      state.thirdGameHallMaintainsMap = action.payload.data
    },
    setAGIN: (state, action) => {
      state.AGIN = action.payload
        ? {
            ...action.payload,
            game_name: 'AGIN',
            typeKey: 'AGIN'
          }
        : null
    },
    setDBSport: (state, action) => {
      state.DBSport = action.payload
        ? {
            ...action.payload,
            game_name: 'DBSport',
            typeKey: 'DBSport'
          }
        : null
    },
    setDTSGames: (state, action) => {
      const data = action.payload || []
      state.DTSGamesMap = data.reduce(
        (pre, cur) => ({
          ...pre,
          [cur.name]: {
            ...cur,
            isApiGame: true,
            isMultiplayerGame: true,
            group_type: 'multiplayer_game',
            typeKey: API_GAME_TYPE_KEY[cur.name]
          }
        }),
        {}
      )
    },
    setEveryTimeDraw: (state, action) => {
      const list = action.payload?.data || []
      state.everyTimeDraw = list
      window.localStorage.setItem('PRIZE_EXPLOSION_DATA', JSON.stringify(list))
    },
    setThirdGameCollects: (state, action) => {
      state.thirdGameCollectsMap = action.payload?.data?.reduce(
        (pre, cur) => ({ ...pre, [cur?.id]: cur }),
        {}
      )
    }
  }
})
const { actions, reducer } = s
export default reducer
export const {
  isLoading,
  setError,
  clearError,
  setGamingGames,
  setThirdGameHallMaintains,
  setThirdGameCollects,
  setAGIN,
  setDBSport,
  setDTSGames,
  setEveryTimeDraw,
  setGameStatistics
} = actions

//收藏 取消收藏
export const collectOrCencelThirdGame = data =>
  request({
    url: `/api/third_games/i/coll`,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: fetchThirdGameCollect
  })

//获取收藏列表
export const fetchThirdGameCollect = () =>
  request({
    url: `/api/third_games/i/coll`,
    isLoading,
    loadError: setError,
    dataLoaded: setThirdGameCollects
  })

//获取维护大厅
export const fetchThirdGameHallMaintain = () =>
  request({
    url: `/api/third_games/hall/maintain`,
    isLoading,
    loadError: setError,
    dataLoaded: setThirdGameHallMaintains
  })

export const fetchThirdGames = ({ page = 1, limit = 20, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/third_games/?${qs}`,
    isLoading,
    loadError: setError
  })
}

export const fetchGamingGames = () => {
  const qs = makeFilters({
    filters: {
      platform: 'OB',
      is_hall: false
    }
  })
  return request({
    // url: `/api/gaming_games/?${qs}`,
    url: `/api/third_games/?${qs}`,
    isLoading,
    loadError: setError,
    dataLoaded: setGamingGames
  })
}

export const fetchGamingUrl = data =>
  request({
    url: `/rpc/games/l`,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })

export const fetchTransferIn = (data = {}) =>
  request({
    url: `/rpc/games/transfer/in`,
    options: {
      body: { ...data },
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })

export const fetchGamingBets = ({ page = 1, limit = 20, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/gaming_bets?${qs}`,
    loadError: setError,
    isLoading
  })
}

export const fetchTeamGamingBets = ({ page = 1, limit = 20, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/gaming_bets/team?${qs}`,
    loadError: setError,
    isLoading
  })
}

//实时爆奖数据
export const getEveryTimeDraw = () => {
  return request({
    url: `/api/jobs/every_time_draw`,
    loadError: setError,
    isLoading,
    dataLoaded: setEveryTimeDraw
  })
}

//获取游戏风格主题筛选条件配置
export const getGameThemeCategory = () => {
  return request({
    url: `/api/third_games/get_game_theme_category`,
    loadError: setError,
    // isLoading,
  })
}