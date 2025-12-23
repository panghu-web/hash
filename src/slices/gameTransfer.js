/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

/**
 * 游戏转账
 */

import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { hall } from 'data/wallet'
import { fetchWallets } from 'slices/wallet'
import { API_GAME_TRANSFER } from '../constants'

const normalize = name => (hall[name] ? hall[name].plat : '')

const initialState = {
  src: '',
  dst: 'AGIN',
  game: '',
  platform: null,
  gameParams: null,
  loading: false,
  error: null,
  visible: false,
  amount: ''
}

const s = createSlice({
  name: 'gameTransfer',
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

    showGameTransfer: (state, action) => {
      const { src, dst, platform, game, gameParams = null } =
        action.payload || {}

      state.visible = true
      state.platform = platform
      state.game = game
      state.src = normalize(src)
      state.dst = normalize(dst)
      state.gameParams = gameParams
    },

    hideGameTransfer: (state, action) => {
      return initialState
    },

    setValues: (state, action) => {
      Object.keys(action.payload).map(key => {
        state[key] = action.payload[key]
        return key
      })
    },

    transferSucceeded: (state, action) => {
      state.transfered = true
    }
  }
})

const { reducer, actions } = s
export default reducer
export const {
  showGameTransfer,
  hideGameTransfer,
  transferSucceeded,
  setValues,
  setError,
  clearError,
  isLoading
} = actions

/**
 * p2p 转账接口，支持钱包转入平台， 平台转入钱包， 平台对转平台
 *
 * @param src {string}     转账来源，为空则表示中心钱包
 * @param dst {string}     转账目的地，为空则表示中心钱包
 * @param amount {string}  转账金额
 * @returns {Function}
 */
export const p2p = ({ src, dst, amount }) => {
  return request({
    url: API_GAME_TRANSFER.p2p,
    options: {
      method: 'POST',
      body: {
        src,
        dst,
        amount
      }
    },
    loadError: setError,
    dataLoaded: transferSucceeded,
    isLoading,
    afterSuccess: fetchWallets
  })
}

/**
 * 一键将平台余额全部转入中心钱包
 * @param platform
 * @returns {Function}
 */
export const flashBack = ({ platform }) =>
  request({
    url: API_GAME_TRANSFER.in,
    options: {
      body: {
        platform
      },
      method: 'POST'
    },
    isLoading,
    dataLoaded: transferSucceeded,
    loadError: setError
  })

/**
 * 一键将所有平台的余额归到中心钱包
 * @returns {action}
 */
export const flashBackAll = () =>
  request({
    url: API_GAME_TRANSFER['in-all'],
    options: { method: 'POST' },
    isLoading,
    dataLoaded: transferSucceeded,
    loadError: setError,
    afterSuccess: fetchWallets
  })

/**
 * 一键将中心钱包转入到平台
 * @param platform
 * @returns {Function}
 */
export const flashIn = ({ platform }) => {
  return request({
    url: API_GAME_TRANSFER.out,
    options: {
      body: {
        platform
      },
      method: 'POST'
    },
    isLoading,
    afterSuccess: fetchWallets
  })
}
