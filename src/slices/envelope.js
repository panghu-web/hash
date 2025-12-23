import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { makeFilters } from '../utils/utils'
import store from 'store'
// import { profile } from 'slices/user'
const initialState = {
  loading: false,
  envelopeLoading: false,
  error: null,
  data: {},
  packetData: {},
  confData: {}
}

const s = createSlice({
  name: 'envelope',
  initialState,
  reducers: {
    isLoading: (state, action) => {
      state.loading = action.payload
    },
    isenvelopeLoading: (state, action) => {
      state.envelopeLoading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    setenvelope: (state, action) => {
      state.data = { ...state.data, ...action.payload.data }
    },
    setEnvelopesConf: (state, action) => {
      state.data = action.payload.data
      // state.baseConf = {
      //   group: 'http://gkoereiujfisonsv.com?sdjifweurw=eriewur987',
      //   link: 'https://t.me/jij9832746234',
      // }
    },
    setRedPacket: (state, action) => {
      // 个人中心已发送红包金额(数据为累计统计数据， 约10分钟统计一次)
      state.packetData = action.payload
    },
    setConfData: (state, action) => {
      state.confData = action.payload.data
    }
  }
})
const { actions, reducer } = s
export default reducer
export const {
  isLoading,
  isenvelopeLoading,
  setenvelope,
  setUsdtenvelope,
  setError,
  setEnvelopesConf,
  setRedPacket,
  setConfData
} = actions

// 红包基础配置
export const fetchEnvelopesConf = () => {
  return request({
    url: '/api/red_packets/base/conf',
    loadError: setError,
    isLoading,
    dataLoaded: setEnvelopesConf
  })
}

// 保存红包基础配置
export const saveEnvelopesConf = data => {
  return request({
    url: '/api/red_packets/base/conf',
    options: {
      method: 'POST',
      body: data
    },
    loadError: setError,
    isLoading
  })
}

// 发送红包
export function sendEnvelope(data) {
  return request({
    url: '/api/red_packets/send',
    options: {
      method: 'POST',
      body: data
    },
    isLoading: isenvelopeLoading,
    loadError: setError,
    dataLoaded: setenvelope
  })
}

// 未登录用户领取红包
export function recvNoLogin(data) {
  return request({
    url: '/api/red_packets/no_login/recv',
    options: {
      method: 'POST',
      body: data
    },
    isLoading,
    loadError: setError
  })
}

// 已登录用户领取红包
export function recvLogin(data) {
  return request({
    url: '/api/red_packets/recv',
    options: {
      method: 'POST',
      body: data
    },
    isLoading,
    loadError: setError
  })
}

// 所有红包列表
export const fetchEnvelopeLogList = ({ page = 1, limit = 10, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/red_packets?${qs}`,
    loadError: setError,
    isLoading
    // dataLoaded: setenvelopesList
  })
}

// 红包详情
export const fetchEnvelopeLogDetail = order_no => {
  return request({
    url: `/api/red_packets/${order_no}/detail`,
    loadError: setError,
    isLoading
  })
}

// 红包账变明细
export const fetchEnvelopeAccountLogList = ({
  page = 1,
  limit = 10,
  filters
}) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/account_logs?${qs}`,
    loadError: setError,
    isLoading
    // dataLoaded: setenvelopesList
  })
}

// 个人中心已发送红包金额(数据为累计统计数据， 约10分钟统计一次)
export const fetchRedPacketAmount = ({ currency }) => {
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
    url: `/api/users/i/red_packet?filters={currency: ${currency}}`,
    loadError: setError,
    isLoading,
    dataLoaded: setRedPacket
  })
}

// 未登录获取官方红包群
export const fetchRedPacketOfficial = () => {
  return request({
    url: '/api/red_packets/official/conf',
    loadError: setError,
    isLoading,
    dataLoaded: setConfData
  })
}

// 撤销已发送的红包
export const cancelSendRed = id => {
  return request({
    url: `/api/red_packets/send_back/${id}`,
    loadError: setError,
    isLoading
  })
}
