import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { groupArray } from '../utils/utils'
import { getCards } from './cards'

const initialState = {
  loading: false,
  error: null,
  channels: [],
  channelList: [],
  channel: {}
}

const s = createSlice({
  name: 'channel',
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
    setChannels: (state, action) => {
      // const channels = action.payload?.data || []
      const channelArr = [...action.payload?.data]
      const channels = channelArr.filter(s => s.can_recharge)
      const channelList = channels.map(channel => {
        return {
          ...channel,
          channelName: ['bank', 'rgalipay'].includes(channel.name) ? 'gfpay': channel.name
        }
      })
      const channelcardsList = channelArr.map(channel => {
        return {
          ...channel,
          channelName: ['bank', 'rgalipay'].includes(channel.name) ? 'gfpay': channel.name
        }
      })
      const channelsGroups = groupArray(channelList, 'channelName')
      const channelsGroupsList = groupArray(channelcardsList, 'name')
      state.channels = channelsGroups || []
      state.channelList = channelsGroupsList || []
      if (!state.channel?.name) {
        state.channel = channels[0] || {}
      } else if (state.channel?.name && !channels.some(s => s.name === state.channel?.name)) {
        state.channel = channels[0] || {}
      } else if (state.channel?.name) {
        // 同步更新当前选中的渠道，确保 grants 等字段是最新的
        const updatedChannel = channels.find(s => s.name === state.channel.name)
        if (updatedChannel) {
          state.channel = updatedChannel
        }
      }
    },
    setChannel: (state, action) => {
      state.channel = action.payload || state.channels[0] || {}
    }
  }
})

const { actions, reducer } = s
export default reducer
export const {
  isLoading,
  setError,
  clearError,
  setChannel,
  setChannels
} = actions

export const getChannels = body => {
  const qs = new URLSearchParams(body || {}).toString()
  return request({
    url: `/api/channels?${qs}`,
    isLoading,
    dataLoaded: setChannels,
    afterSuccess: getCards
  })
}
