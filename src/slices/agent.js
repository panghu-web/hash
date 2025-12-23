/**
 * 推广
 */

import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { makeFilters } from '../utils/utils'

const initialState = {
  loading: false,
  error: null,
  total_num: 0,
  l1_num: 0,
  l2_num: 0,
  l3_num: 0,
  level_1_flow: 0,
  level_2_flow: 0,
  level_3_flow: 0,
  level_1_flow_trx: 0,
  level_2_flow_trx: 0,
  level_3_flow_trx: 0,
  level_1_flow_fee: 0,
  level_2_flow_fee: 0,
  level_3_flow_fee: 0,
  level_1_flow_fee_trx: 0,
  level_2_flow_fee_trx: 0,
  level_3_flow_fee_trx: 0,
  total_flow: 0,
  total_flow_trx: 0,
  total_np: 0,
  total_np_trx: 0,
  level_1_flow_rate: 0,
  level_2_flow_rate: 0,
  level_3_flow_rate: 0,
  agent_info: {
    // v6 & v8
    balance: 0,
    user_id: 0,
    username: '',
    level_1_users: 0, //直属人数
    new_level_1_users: 0, //新增
    team_new_users: 0, //团队新增
    team_total_users: 0, //总人数
    max_level: 0,
    // v8新增
    yesterday_div_fee: 0, // 昨日分红
    rate: 0 // 分红比例
  },
  agent_bet: {
    level_1_bets: 0,
    team_bets: 0,
    all_bets: 0,
    team_np_amount: 0, //今日团队亏损
    total_np_amount: 0, //所有团队亏损
    div_fee: 0 //可分红金额
  },
  agent_commission: {
    ys_total_fee: 0,
    today_total_fee: 0,
    total_fee: 0
  },
  agent_div_fee: {
    ys_div_fee: 0, // 昨日分红
    div_fee: 0, // 今日预估分红
    total_div_fee: 0 // 累计分红
  },
  third_div_fee: {
    prev_div_fee: 0, //上月团队分红
    team_loss: 0, // 本月团队娱乐亏损
    expected_div_fee: 0, // 本月团队娱乐分红
    total_div_fee: 0 // 总娱乐分红
  },
  real_rate: 0, // 哈希实时工资比例（自身实时工资比例）
  lott_real_rate: 0, // 彩票实时工资比例（自身实时工资比例）
  lott_odds: 1940, // 彩票赔率
  hash_odds: 1950, // 哈希赔率
  cfc_id: null, // 日工资id
  links: [], //链接管理
  agent_commission_fee_confs: [], //日结工资配置
  agent_commission_fee_confs_map: {},
  hash_agent_commission_fee_confs: [], //日结工资配置
  hash_agent_commission_fee_confs_map: {},
  lott_stat_periods_detail: {
    periods: '', // 期号
    user_id: 0, // 用户ID
    username: '', // 用户名
    amount: 0, // 占成金额
    rate: 0, //占成比例
    currency: 1, // 占成币种
    team_lott_np: 0, // 团队彩票亏损
    lott_div_max: 0, //
    lott_div_real: 0, // 分红金额
    lott_fee: 0, // 发放金额（分红金额+保证金）
    start: '', //
    end: '', //
    next_start: '',
    next_end: ''
  },
  // 当前周期 固定时间 不变
  now_lott_stat_periods_detail: {
    periods: '', // 期号
    user_id: 0, // 用户ID
    username: '', // 用户名
    amount: 0, // 占成金额
    rate: 0, //占成比例
    currency: 1, // 占成币种
    team_lott_np: 0, // 团队彩票亏损
    lott_div_max: 0, //
    lott_div_real: 0, // 分红金额
    lott_fee: 0, // 发放金额（分红金额+保证金）
    start: '', //
    end: '', //
    next_start: '',
    next_end: ''
  },
  lott_min_amount: 0, //彩票占成最小金额
  lott_max_amount: 0, //彩票占成最大金额
  lott_rate_list: [], //彩票占成可选比例
  rate: {},
  agentBotLink:'', // 机器人邀请链接
}

const s = createSlice({
  name: 'agent',
  initialState,
  reducers: {
    reset: (state, action) => {
      return initialState
    },
    isLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    setAgentFlowRate: (state, action) => {
      const {
        level_1_flow_rate,
        level_2_flow_rate,
        level_3_flow_rate
      } = action.payload
      state.level_1_flow_rate = level_1_flow_rate
      state.level_2_flow_rate = level_2_flow_rate
      state.level_3_flow_rate = level_3_flow_rate
    },
    setAgent: (state, action) => {
      const data = action.payload
      return {
        ...state,
        ...data
      }
    },
    setAgentInfo: (state, action) => {
      state.agent_info = action.payload
    },
    setAgentBet: (state, action) => {
      state.agent_bet = action.payload
    },
    setAgentCommission: (state, action) => {
      state.agent_commission = action.payload
    },
    setAgentDivFee: (state, action) => {
      state.agent_div_fee = action.payload
    },
    // 娱乐月分红
    setThirdDivFee: (state, action) => {
      console.log(action.payload)

      state.third_div_fee = action.payload
    },
    setRealtimeRate: (state, action) => {
      state.lott_odds = action.payload?.data?.lott_odds || 1940
      state.hash_odds = action.payload?.data?.hash_odds || 1950
      state.cfc_id = action.payload?.data?.cfc_id || null
      state.hash_cfc_id = action.payload?.data?.hash_cfc_id || null
      state.real_rate = action.payload?.data?.real_rate || 0
      state.rate = action.payload?.data
    },
    setAgentBotLink: (state, action) => {
      state.agentBotLink = action.payload?.data?.bot_link || ''
    },
    setAgentLinks: (state, action) => {
      state.links = action.payload?.data || []
    },
    setAgentCommissionFeeConfs: (state, action) => {
      const arr = action.payload?.data || []
      const cur = arr?.find(s => s.id === state?.cfc_id) || {}
      state.agent_commission_fee_confs =
        arr.filter(s => s.rate <= cur?.rate) || []
      state.agent_commission_fee_confs_map = arr.reduce(
        (p, c) => ({ ...p, [c.id]: c }),
        {}
      )
    },
    setHashAgentCommissionFeeConfs: (state, action) => {
      const arr = action.payload?.data || []
      const cur = arr?.find(s => s.id === state?.hash_cfc_id) || {}
      state.hash_agent_commission_fee_confs =
        arr.filter(s => s.rate <= cur?.rate) || []
      state.hash_agent_commission_fee_confs_map = arr.reduce(
        (p, c) => ({ ...p, [c.id]: c }),
        {}
      )
    },
    setLottStatPeriodsDetail: (state, action) => {
      state.lott_stat_periods_detail = action.payload?.data
    },
    setNowLottStatPeriodsDetail: (state, action) => {
      state.now_lott_stat_periods_detail = action.payload?.data
      state.lott_stat_periods_detail = action.payload?.data
    },
    setAgentDivDetail: (state, action) => {
      state.lott_rate_list = action.payload?.data?.rate_list || []
      state.lott_min_amount = action.payload?.data?.lott_min_amount
      state.lott_max_amount = action.payload?.data?.lott_max_amount
    }
  }
})

const { actions, reducer } = s
export default reducer
export const {
  reset,
  isLoading,
  setAgent,
  setAgentFlowRate,
  setError,
  setAgentInfo,
  setAgentBet,
  setAgentCommission,
  setAgentDivFee,
  setThirdDivFee,
  setRealtimeRate,
  setAgentBotLink,
  setAgentLinks,
  setAgentCommissionFeeConfs,
  setHashAgentCommissionFeeConfs,
  setLottStatPeriodsDetail,
  setNowLottStatPeriodsDetail,
  setAgentDivDetail
} = actions

//人脉注单和返佣统计 包含trc20流水和trx流水一级对应等级人数和返佣
export const fetchAgent = () => {
  return request({
    url: '/api/agent_relations/commission/bet/total',
    loadError: setError,
    isLoading,
    dataLoaded: setAgent
  })
}

//人脉 注单和盈利统计
export const fetchAgentBetTotal = ({ page = 1, limit = 10, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/agent_relations/user/bet/total?${qs}`,
    loadError: setError,
    isLoading
  })
}

export const fetchCommissionFeeConfs = () => {
  return request({
    url: `/api/agents/i/flow_rate`,
    loadError: setError,
    isLoading,
    dataLoaded: setAgentFlowRate
  })
}

export const fetchAgentInfo = () => {
  return request({
    url: `/api/agents/i/info`,
    loadError: setError,
    isLoading,
    dataLoaded: setAgentInfo
  })
}
//v6      v8用于线路业绩
export const fetchAgentBet = ({ filters }) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/agents/i/bets?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded: setAgentBet
  })
}
export const fetchAgentCommission = ({ filters }) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/agents/i/commission?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded: setAgentCommission
  })
}

export const fetchPerformanceInquiry = data => {
  return request({
    url: `/api/agents/i/bets/query`,
    loadError: setError,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    }
  })
}

//             v8新版代理新增接口
// 2.1.1 基础信息
export const fetchNewAgentInfo = ({ filters }) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/agents/i/info?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded: setAgentInfo
  })
}

// 2.1.3 分红结算
export const fetchAgentDivFee = ({ filters }) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/agents/i/div_fee?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded: setAgentDivFee
  })
}
//2.1.4 团队业绩
export const fetchTeamInfo = data => {
  return request({
    url: `/api/agents/i/team/query`,
    loadError: setError,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    }
  })
}

// 2.1.5 团队直属下级集合
export const fetchAllTeamData = data => {
  return request({
    url: `/api/agents/i/team/all_team_data`,
    loadError: setError,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    }
  })
}

//团队详情
export const fetchTeamDetails = ({ page = 1, limit = 10, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/account_logs/team_details?${qs}`,
    loadError: setError,
    isLoading
  })
}

// 娱乐详情 汇总 收益
export const fetchEntertainmentInfo = data => {
  return request({
    url: `/api/agents/i/team/third_query`,
    loadError: setError,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    }
  })
}

// 娱乐详情 直属下级
export const fetchThirdTeamDataDetails = data => {
  return request({
    url: `/api/agents/i/team/third_team_data`,
    loadError: setError,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    }
  })
}

//2.2.1 实时工资
export const fetchRealtimeInfo = data => {
  return request({
    url: `/api/agents/i/real/query`,
    loadError: setError,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    }
  })
}
// 2.2.2 修改实时工资比例
export const changeRealRate = data => {
  return request({
    url: `/api/agents/i/real/change`,
    loadError: setError,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    }
  })
}

// 2.2.3 我的实时工资比例（自身实时工资比例）
export const fetchRealtimeRate = () => {
  return request({
    url: `/api/agents/i/real/rate`,
    loadError: setError,
    isLoading,
    dataLoaded: setRealtimeRate
  })
}

// 2.2.4 日工资
export const fetchDayInfo = data => {
  return request({
    url: `/api/agents/i/day/query`,
    loadError: setError,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    }
  })
}

// 2.2.5 修改日结工资比例设定
export const changeDayRate = data => {
  return request({
    url: `/api/agents/i/day/change`,
    loadError: setError,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    }
  })
}

//2.2.6 获取日结工资配置
export const fetchAgentCommissionFeeConfs = () => {
  return request({
    url: `/api/commission_fee_confs`,
    loadError: setError,
    isLoading,
    dataLoaded: setAgentCommissionFeeConfs
  })
}
//2.2.6 获取哈希日结工资配置
export const fetchHashAgentCommissionFeeConfs = () => {
  return request({
    url: `/api/commission_fee_confs/hash`,
    loadError: setError,
    isLoading,
    dataLoaded: setHashAgentCommissionFeeConfs
  })
}
// 2.2.7 获取彩票占成详情
export const fetchLottStatPeriodsDetail = ({ filters }) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lott_stat_periods/i/detail?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded:
      filters?.periods_num === 0
        ? setNowLottStatPeriodsDetail
        : setLottStatPeriodsDetail
  })
}

//2.2.8 获取彩票占成可选比例
export const fetchAgentDivDetail = () => {
  return request({
    url: `/api/div_confs/i/detail`,
    loadError: setError,
    isLoading,
    dataLoaded: setAgentDivDetail
  })
}

// 2.2.9. 彩票占成存入金额
export const lottStatPeriodsSave = data => {
  return request({
    url: `/api/lott_stat_periods/i/save`,
    loadError: setError,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    }
  })
}

//获取机器人推广链接
export const fetchAgentBotLink = () => request({
    url: `/api/agent_links/bot`,
    loadError: setError,
    isLoading,
    dataLoaded: setAgentBotLink
})

//2.3.1 查看代理链接
export const fetchAgentLinks = ({ page = 1, limit = 10, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/agent_links?${qs}`,
    loadError: setError,
    isLoading,

    dataLoaded: setAgentLinks
  })
}

// 2.3.2 创建代理链接
export const createAgentLink = data => {
  return request({
    url: `/api/agent_links`,
    loadError: setError,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    },
    afterSuccess: fetchAgentLinks
  })
}

// 2.3.3 删除代理链接
export const deleteAgentLink = id => {
  return request({
    url: `/api/agent_links/delete/${id}`,
    loadError: setError,
    isLoading,
    options: {
      body: {},
      method: 'POST'
    },
    afterSuccess: fetchAgentLinks
  })
}
// 2.4 开户
export const createAccount = data => {
  return request({
    url: `/api/agents/i/sub/user/create`,
    loadError: setError,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    }
  })
}

// 会员列表
export const fetchTeamVipList = ({ page = 1, limit = 10, filters }) => {
  const qs = makeFilters({ filters, page, limit })

  return request({
    url: `/api/agents/i/team_info_list?${qs}`,
    extra_headers: {
      'Cache-Control': 'no-store'
    },
    loadError: setError,
    isLoading
  })
}
// 会员用户设置
export const updateTeamVip = data => {
  return request({
    url: `/api/agents/i/real/change`,
    loadError: setError,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    }
  })
}

// 娱乐月分红
export const fetchThirdDivFet = () => {
  return request({
    url: `/api/agents/i/third_div_fee`,
    loadError: setError,
    isLoading,
    dataLoaded: setThirdDivFee
  })
}

// 续存状态保存
export const updateRenewalStatus = data => {
  return request({
    url: `/api/lott_stat_periods/i/save_status`,
    loadError: setError,
    isLoading,
    options: {
      body: data,
      method: 'POST'
    }
  })
}

// 查看下级接口
export const fetchTeamInfoDetail = ({user_id, currency}) => {
  return request({    
    url: `/api/agents/i/team_info?filters={"user_id": ${user_id}, "currency": ${currency}}`,
    loadError: setError,
    isLoading,
  })
}
