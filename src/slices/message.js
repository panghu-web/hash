import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { getDecode, makeFilters } from 'utils'
const initialState = {
  data: [],
  meta: {},
  message: [], // FIXME ???
  visible: false,
  unreadCount: 0, //未读消息
  loading: false,
  error: null,
  count: 0,
  liveData: []
}

const s = createSlice({
  name: 'message',
  initialState,
  reducers: {
    setUnreadCount: (state, action) => {
      state.unreadCount = action.payload.data.count
    },
    isLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    setData: (state, action) => {
      const { data, meta, count } = action.payload
      state.data = data
      state.meta = meta
      state.count = count
    },
    setAllNotice: (state, action) => {
      state.count = action.payload.count
      state.message = action.payload.data
    },
    setRead: (state, action) => {
      const { ids } = action.payload
      state.data.forEach(message => {
        ids.forEach(id => {
          if (message.id === id) {
            message.is_read = true
          }
        })
      })
    },
    setReadAll: (state, action) => {
      state.data.forEach(message => {
        message.is_read = true
      })
    },
    showMessage: (state, action) => {
      const payload = action.payload
      state.message = state.data.filter(message => message.id === payload)[0]
      if (payload === state.message.id) {
        state.data.forEach(message => {
          state.visible = true
        })
      }
    },
    hideMessage: (state, action) => {
      state.visible = false
    },
    setNoticesLive: (state, action) => {
      const data = [
        {
          begin: '2024-11-13T16:00:00Z',
          channel: '',
          content: '',
          cover: '',
          end: '2025-10-31T16:00:00Z',
          id: 21,
          level: '',
          link: '',
          live: true,
          mtdata: {},
          object: 'notice',
          platform: '',
          scope: '',
          sort: 0,
          title: 'Y2VzaGk=',
          type: 'open',
          visual_domains: ''
        },
        {
          begin: '2024-08-31T16:00:00Z',
          channel: '',
          content: '',
          cover: 'uploads/20d2e1a24e3f47e3b0abcc93b61a746c.jpg',
          end: '2025-09-29T16:00:00Z',
          id: 17,
          level: '',
          link: '',
          live: true,
          mtdata: {},
          object: 'notice',
          platform: '',
          scope: 'PC',
          sort: 0,
          title: '4piF4piFSnBhaeeslOeslOWKoOi1oDIuMCXimIXimIU=',
          type: 'open',
          visual_domains: ''
        }
      ]
      state.liveData = data.map(s => ({
        ...s,
        content: getDecode(s.content),
        title: getDecode(s.title)
      }))
    }
  }
})

const { actions, reducer } = s
export default reducer
export const {
  setUnreadCount,
  isLoading,
  setData,
  setAllNotice,
  setError,
  setRead,
  setReadAll,
  setNoticesLive,
  showMessage,
  hideMessage
} = actions

export const fetchUnreadMessages = () =>
  request({
    url: '/api/messages/unread_count',
    isLoading,
    dataLoaded: setUnreadCount
  })

export const fetchUnreadMessagesAll = () =>
  request({
    url: '/api/messages/all',
    isLoading,
    dataLoaded: setData
  })

export const getMessageType = ({ type, page }) =>
  request({
    url: `/api/messages/${type}?page=${page}&limit=10`,
    isLoading,
    dataLoaded: setAllNotice
  })

/**
 * 标记消息为已读
 * @param idsArray
 * @returns {*}
 */
export const read = ({ idsArray }) =>
  request({
    url: '/api/messages/read',
    options: {
      body: {
        ids: idsArray
      },
      method: 'POST'
    },
    isLoading,
    afterSuccess: () => setRead({ ids: idsArray })
  })

export const readAll = () =>
  request({
    url: '/api/messages/read_all',
    options: {
      body: {},
      method: 'POST'
    },
    isLoading,
    afterSuccess: () => setReadAll()
  })

export const deleteMessage = ({ idsArray }) => {
  return request({
    url: '/api/messages/delete',
    options: {
      body: {
        ids: idsArray
      },
      method: 'POST'
    },
    isLoading
  })
}

/**
 * 获取所有消息列表
 * @param page
 * @param limit
 * @param filters
 * @returns {*}
 */
export const fetchMessages = ({ page, limit, filters }) => {
  const qs = makeFilters({ page, limit, filters })
  return request({
    url: `/api/messages/i?${qs}`,
    loadError: setError,
    dataLoaded: setData,
    isLoading
  })
}

export const fetchNoticesLive = (scope = '') => {
  const filters = { scope, page: 1, per_page: 10 }
  const qs = makeFilters({ filters })
  return request({
    url: `/api/notices/live/v2?${qs}`,
    isLoading,
    dataLoaded: setNoticesLive
  })
}
