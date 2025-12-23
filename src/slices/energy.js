/**
 * 能量租赁
 */

import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { makeFilters } from 'utils'

const initialState = {
  configLoading: false,
  // 当前是否执行过 检测地址有效性
  isCheckAddressValid: false,
  loading: false,
  error: null,
  data: [],
  config: {},
  activity: [],
  smartAddress: {
    single: [],
    multiple: []
  },
  remain: {
    energy: 0,
    bandwidth: 0
  }
}

const s = createSlice({
  name: 'energy',
  initialState,
  reducers: {
    isConfigLoading: (state, action) => {
      state.configLoading = action.payload
    },
    isLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    setEnergyConfig: (state, action) => {
      state.config = action.payload
    },
    setEnergyActivity: (state, action) => {
      state.activity = action.payload?.data || []
    },
    setEnergySmartAddress: (state, action) => {
      // 获取接口返回值第一个取样 批量/单个
      const { op_type } = action?.payload?.data?.[0]
      if (op_type === 0) {
        state.smartAddress.single = action?.payload?.data
      } else if (op_type === 1) {
        state.smartAddress.multiple = action?.payload?.data
      }
    },
    setIsCheckAddressValid: (state, action) => {
      state.addressStatus = action?.payload?.data
    },
    setRemain: (state, action) => {
      state.remain = action?.payload?.data
    }
  }
})

const { actions, reducer } = s
export default reducer
export const {
  isLoading,
  setBets,
  setError,
  setEnergyConfig,
  setEnergyActivity,
  setEnergySmartAddress,
  isConfigLoading,
  setIsCheckAddressValid,
  setRemain
} = actions

// 查询租赁配置
export const fetchEnergyConfig = () => {
  return request({
    url: `/api/lease_confs`,
    loadError: setError,
    dataLoaded: setEnergyConfig,
    isLoading: isConfigLoading
  })
}

// 检测地址是否有效
export const checkAddressValid = address => {
  return request({
    method: 'POST',
    url: `/api/lease_logs/check_active`,
    options: {
      body: {
        to_address: address
      },
      method: 'POST'
    },
    loadError: setError,
    dataLoaded: setIsCheckAddressValid,
    isLoading
  })
}
// 获取可参与的活动 （仅限当日首笔余额购买， 参与过，则不再返回活动）
export const fetchEnergyActivity = value => {
  return request({
    url: `/api/lease_logs/jobs?to_address=${value}`,
    loadError: setEnergyActivity,
    dataLoaded: setEnergyActivity,
    isLoading
  })
}

// 通过余额购买能量
export const buyEnergy = data => {
  return request({
    url: `/api/lease_logs/balance`,
    loadError: setError,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading
  })
}
// 智能购买
export const buyEnergySmart = data => {
  return request({
    url: `/api/lease_logs/smart`,
    loadError: setError,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading
  })
}

// 查看智能监控的地址
export const fetchEnergySmartAddress = ({ op_type = 0 }) => {
  const qs = makeFilters({ filters: { op_type } })
  return request({
    url: `/api/lease_logs/smart?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded: setEnergySmartAddress
  })
}

// 激活地址
export const activeAddress = data => {
  return request({
    url: `/api/lease_logs/activate`,
    loadError: setError,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading
  })
}

// 购买记录
export const fetchEnergyRecord = ({ page = 1, limit = 10, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/lease_logs?${qs}`,
    loadError: setError,
    isLoading
  })
}

/**
 * 
 * @param {*} data 
 * @returns 
 * --data '
{
    "to_address":"TSf3svLqtzmK5K5E9gNWxkbGm4rjAHP4QS\nTEJDWSE65iLcKD8uBr9sHukXEjEcJ1634S",
    "op_type": 1,
    "active": true, # false

}'
 */
// # 更新监控地址的接口， 仅对已监控的地址更新有效， 新增地址需要重新建立订单才有效
export const updateSmartAddress = data => {
  return request({
    url: `/api/lease_logs/smart/address/update`,
    loadError: setError,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading
  })
}

// 带宽租赁余额购买
export const buyBandwidth = data => {
  return request({
    url: `/api/lease_logs/bandwidth/balance`,
    loadError: setError,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading
  })
}

// 查询剩余能量和带宽
export const fetchRemain = () => {
  return request({
    url: `/api/lease_logs/remain`,
    loadError: setError,
    isLoading,
    dataLoaded: setRemain
  })
}
