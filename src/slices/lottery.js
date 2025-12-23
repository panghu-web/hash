import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { makeFilters } from '../utils/utils'
import { profile } from './user'
import { lotteryGame } from 'data/home'
import {
  SSC_GROUPS_MAP,
  SSC_RULES_LOCAL_INFO_MAP,
  KSC_GROUPS_MAP,
  KSC_RULES_LOCAL_INFO_MAP,
  SYXW_GROUPS_MAP,
  SYXW_RULES_LOCAL_INFO_MAP,
  PK10_GROUPS_MAP,
  PK10_RULES_LOCAL_INFO_MAP,
  KS_GROUPS_MAP,
  KS_RULES_LOCAL_INFO_MAP,
  PC28_GROUPS_MAP,
  PC28_RULES_LOCAL_INFO_MAP,
  SD_GROUPS_MAP,
  SD_RULES_LOCAL_INFO_MAP,
  LHC_GROUPS_MAP,
  LHC_RULES_LOCAL_INFO_MAP
} from 'data/lottery'
import queryString from 'query-string'
import { APP_NAME } from '../constants'

const STATIC_GROUPS_RULES_MAP = {
  时时彩: {
    groups: SSC_GROUPS_MAP,
    roules: SSC_RULES_LOCAL_INFO_MAP
  },
  快速彩: {
    groups: {
      ...SSC_GROUPS_MAP,
      ...KSC_GROUPS_MAP
    },
    roules: {
      ...SSC_RULES_LOCAL_INFO_MAP,
      ...KSC_RULES_LOCAL_INFO_MAP
    }
  },
  十一选五: {
    groups: SYXW_GROUPS_MAP,
    roules: SYXW_RULES_LOCAL_INFO_MAP
  },
  PK10: {
    groups: PK10_GROUPS_MAP,
    roules: PK10_RULES_LOCAL_INFO_MAP
  },
  快三: {
    groups: KS_GROUPS_MAP,
    roules: KS_RULES_LOCAL_INFO_MAP
  },
  PC28: {
    groups: PC28_GROUPS_MAP,
    roules: PC28_RULES_LOCAL_INFO_MAP
  },
  '3D': {
    groups: SD_GROUPS_MAP,
    roules: SD_RULES_LOCAL_INFO_MAP
  },
  六合彩: {
    groups: LHC_GROUPS_MAP,
    roules: LHC_RULES_LOCAL_INFO_MAP
  }
}

const initialState = {
  loading: false,
  isBetLotteryLoading: false,
  error: null,
  lotteryGamesMap: lotteryGame,
  lotteryGamesIdMap: {},
  groupMap: {},
  ruleMap: {}
}

const s = createSlice({
  name: 'lottery',
  initialState,
  reducers: {
    isLoading: (state, action) => {
      state.loading = action.payload
    },
    setBetLotteryLoading: (state, action) => {
      state.isBetLotteryLoading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    clearError: (state, action) => {
      state.error = null
    },
    setLotteryGamesRules: (state, action) => {
      const array = Object.values(action.payload.data)
      const groupMap = {}
      const ruleMap = {}
      array.forEach(arrayItem => {
        const arrayItemList = arrayItem?.groups || []
        groupMap[arrayItem?.name] = {}
        ruleMap[arrayItem?.name] = {}
        arrayItemList.forEach(group => {
          groupMap[arrayItem?.name][group.name] = {
            sort: 999,
            ...(STATIC_GROUPS_RULES_MAP?.[arrayItem?.name]?.groups?.[
              group.name
            ] || {}),
            ...group,
            team: group.team.map(team => {
              return {
                ...team,
                rule: team.rule.map(rule => {
                  const _full_name = rule.full_name
                  const _rule = {
                    sort: 999,
                    num_code: '0,1,2,3,4',
                    team_name: team.name,
                    group_name: group.name,
                    ...(STATIC_GROUPS_RULES_MAP?.[arrayItem?.name]?.roules?.[
                      _full_name
                    ] || {}),
                    ...rule,
                    full_name: _full_name
                  }
                  ruleMap[arrayItem?.name][_full_name] = _rule
                  return _rule
                })
              }
            })
          }
        })
        state.ruleMap = ruleMap
        state.groupMap = groupMap
      })
    },
    setLotteryGames: (state, action) => {
      const array = action.payload.data || []
      const lotteryGamesData = array.map(s => ({
        ...(lotteryGame[s.name] || {}),
        game_id: s.id,
        fixed_amount:
          s.fixed_amount
            ?.split(',')
            ?.filter(s => s !== '')
            ?.map(s => Number(s)) || [],
        scopeUSDT: `${s.web_amount_min || 0}-${s.web_amount_max || 0} USDT`,
        scopeTRX: `${s.web_trx_amount_min || 0}-${s.web_trx_amount_max ||
          0} TRX`,
        scopeCNY: `${s.web_cny_amount_min || 0}-${s.web_cny_amount_max ||
          0} CNY`,
        limitStartUSDT: s.web_amount_min || 0,
        limitStartTRX: s.web_trx_amount_min || 0,
        limitStartCNY: s.web_cny_amount_min || 0,
        limitUSDT: s.web_amount_max || 0,
        limitTRX: s.web_trx_amount_max || 0,
        limitCNY: s.web_cny_amount_max || 0,
        transferScopeUSDT: `${s.amount_min || 0}-${s.amount_max || 0} USDT`,
        transferScopeTRX: `${s.trx_amount_min || 0}-${s.trx_amount_max ||
          0} TRX`,
        transferLimitStartUSDT: s.amount_min || 0,
        transferLimitStartTRX: s.trx_amount_min || 0,
        transferLimitUSDT: s.amount_max || 0,
        transferLimitTRX: s.trx_amount_max || 0,
        isHashLottery: true,
        ...s
      }))
      // .sort((a, b) => a.sort - b.sort)
      state.lotteryGamesMap = lotteryGamesData.reduce(
        (pre, cur) => ({
          ...pre,
          [cur.name]: cur
        }),
        {}
      )
      state.lotteryGamesIdMap = lotteryGamesData.reduce(
        (pre, cur) => ({
          ...pre,
          [cur.id]: cur
        }),
        {}
      )
    }
  }
})
const { actions, reducer } = s
export default reducer
export const {
  isLoading,
  setBetLotteryLoading,
  setError,
  clearError,
  setLotteryGamesRules,
  setLotteryGames
} = actions

export const fetchLotteryGamesRules = () =>
  request({
    url: `/api/games/rules/v2`,
    isLoading,
    loadError: setError,
    dataLoaded: setLotteryGamesRules
  })

export const fetchLotteryGames = () =>
  request({
    url: `/api/games/new_lott?limit=299&page=1`,
    isLoading,
    loadError: setError,
    dataLoaded: setLotteryGames
  })

export const betLottery = params =>
  request({
    url: '/api/web_bets/lott',
    options: {
      body: { auto_type: APP_NAME, ...params },
      method: 'POST'
    },
    isLoading: setBetLotteryLoading,
    loadError: setError,
    afterSuccess: profile
  })

/*************** 时时彩 *******************/

//波场冷热
export const fetchLotteryLog05sColdHot = ({ limit }) =>
  request({
    url: `/api/lottery_log05s/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchLotteryLog1sColdHot = ({ limit }) =>
  request({
    url: `/api/lottery_logs/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchLotteryLog3sColdHot = ({ limit }) =>
  request({
    url: `/api/lottery_log3s/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchLotteryLog5sColdHot = ({ limit }) =>
  request({
    url: `/api/lottery_log5s/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
//波场遗漏
export const fetchLotteryLog05sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lottery_log05s/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchLotteryLog1sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lottery_logs/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchLotteryLog3sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lottery_log3s/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchLotteryLog5sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lottery_log5s/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}

//波场03区块冷热
export const fetchLotteryLog05s03sColdHot = ({ limit }) =>
  request({
    url: `/api/lottery_log033s/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchLotteryLog1s03sColdHot = ({ limit }) =>
  request({
    url: `/api/lottery_log103s/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchLotteryLog3s03sColdHot = ({ limit }) =>
  request({
    url: `/api/lottery_log303s/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchLotteryLog5s03sColdHot = ({ limit }) =>
  request({
    url: `/api/lottery_log503s/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
//波场03区块遗漏
export const fetchLotteryLog05s03sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lottery_log033s/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchLotteryLog1s03sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lottery_log103s/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchLotteryLog3s03sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lottery_log303s/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchLotteryLog5s03sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lottery_log503s/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
//以太坊冷热
export const fetchEthLotteryLogsColdHot = ({ limit }) =>
  request({
    url: `/api/eth_block_logs/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchEthLotteryLog1sColdHot = ({ limit }) =>
  request({
    url: `/api/eth_lottery_logs/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchEthLotteryLog3sColdHot = ({ limit }) =>
  request({
    url: `/api/eth_lottery_log3s/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchEthLotteryLog5sColdHot = ({ limit }) =>
  request({
    url: `/api/eth_lottery_log5s/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchNewEthLotteryLog1sColdHot = ({ limit }) =>
  request({
    url: `/api/eth_lottery_logs/new/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
//以太坊遗漏
export const fetchEthLotteryLogsOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/eth_block_logs/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchEthLotteryLog1sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/eth_lottery_logs/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchEthLotteryLog3sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/eth_lottery_log3s/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchEthLotteryLog5sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/eth_lottery_log5s/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchNewEthLotteryLog1sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/eth_lottery_logs/new/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
//币安冷热
export const fetchBscLotteryLog1sColdHot = ({ limit }) =>
  request({
    url: `/api/bsc_lottery_logs/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchBscLotteryLog3sColdHot = ({ limit }) =>
  request({
    url: `/api/bsc_lottery_log3s/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchBscLotteryLog5sColdHot = ({ limit }) =>
  request({
    url: `/api/bsc_lottery_log5s/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
//币安遗漏
export const fetchBscLotteryLog1sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/bsc_lottery_logs/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchBscLotteryLog3sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/bsc_lottery_log3s/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchBscLotteryLog5sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/bsc_lottery_log5s/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
//台湾彩票冷热
export const fetchTwLotteryLog5sColdHot = ({ limit }) =>
  request({
    url: `/api/tw_lottery_logs/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })

//台湾彩票遗漏
export const fetchTwLotteryLog5sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/tw_lottery_logs/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}

//排列35冷热
export const fetchPl35LotteryLogsColdHot = ({ limit }) =>
  request({
    url: `/api/pl35_lottery_logs/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })

//排列35遗漏
export const fetchPl35LotteryLogsOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/pl35_lottery_logs/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}

/*************** 十一选五 *******************/
//波场Syxw冷热
export const fetchSyxwLotteryLog1sColdHot = ({ limit }) =>
  request({
    url: `/api/lottery_log103s/11x5/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchSyxwLotteryLog3sColdHot = ({ limit }) =>
  request({
    url: `/api/lottery_log303s/11x5/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchSyxwLotteryLog5sColdHot = ({ limit }) =>
  request({
    url: `/api/lottery_log503s/11x5/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
//波场Syxw遗漏
export const fetchSyxwLotteryLog1sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lottery_log103s/11x5/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchSyxwLotteryLog3sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lottery_log303s/11x5/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchSyxwLotteryLog5sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lottery_log503s/11x5/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
//以太坊Syxw冷热
export const fetchSyxwEthLotteryLog1sColdHot = ({ limit }) =>
  request({
    url: `/api/eth_lottery_logs/11x5/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchSyxwEthLotteryLog3sColdHot = ({ limit }) =>
  request({
    url: `/api/eth_lottery_log3s/11x5/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchSyxwEthLotteryLog5sColdHot = ({ limit }) =>
  request({
    url: `/api/eth_lottery_log5s/11x5/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
//以太坊Syxw遗漏
export const fetchSyxwEthLotteryLog1sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/eth_lottery_logs/11x5/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchSyxwEthLotteryLog3sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/eth_lottery_log3s/11x5/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchSyxwEthLotteryLog5sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/eth_lottery_log5s/11x5/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
//币安Syxw冷热
export const fetchSyxwBscLotteryLog1sColdHot = ({ limit }) =>
  request({
    url: `/api/bsc_lottery_logs/11x5/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchSyxwBscLotteryLog3sColdHot = ({ limit }) =>
  request({
    url: `/api/bsc_lottery_log3s/11x5/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchSyxwBscLotteryLog5sColdHot = ({ limit }) =>
  request({
    url: `/api/bsc_lottery_log5s/11x5/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
//币安Syxw遗漏
export const fetchSyxwBscLotteryLog1sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/bsc_lottery_logs/11x5/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchSyxwBscLotteryLog3sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/bsc_lottery_log3s/11x5/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchSyxwBscLotteryLog5sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/bsc_lottery_log5s/11x5/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}

/*************** PK10 *******************/
//波场极速赛车 PK10
export const fetchPK10LotteryLog05sColdHot = ({ limit }) =>
  request({
    url: `/api/lottery_log033s/pk10/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchPK10LotteryLog05sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lottery_log033s/pk10/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
//以太坊Syxw冷热
export const fetchPK10EthLotteryLog1sColdHot = ({ limit }) =>
  request({
    url: `/api/eth_lottery_logs/pk10/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchPK10EthLotteryLog5sColdHot = ({ limit }) =>
  request({
    url: `/api/eth_lottery_log5s/pk10/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
//以太坊Syxw遗漏
export const fetchPK10EthLotteryLog1sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/eth_lottery_logs/pk10/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchPK10EthLotteryLog5sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/eth_lottery_log5s/pk10/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
//币安Syxw冷热
export const fetchPK10BscLotteryLog1sColdHot = ({ limit }) =>
  request({
    url: `/api/bsc_lottery_logs/pk10/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
export const fetchPK10BscLotteryLog5sColdHot = ({ limit }) =>
  request({
    url: `/api/bsc_lottery_log5s/pk10/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
//币安Syxw遗漏
export const fetchPK10BscLotteryLog1sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/bsc_lottery_logs/pk10/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchPK10BscLotteryLog5sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/bsc_lottery_log5s/pk10/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
//台湾彩PK10冷热
export const fetchPK10TwLotteryLog5sColdHot = ({ limit }) =>
  request({
    url: `/api/tw_lottery_logs/pk10/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })
//台湾彩PK遗漏
export const fetchPK10TwLotteryLog5sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/tw_lottery_logs/pk10/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}

//福彩3D冷热
export const fetchFc3dLotteryLogsColdHot = ({ limit }) =>
  request({
    url: `/api/fc3d_lottery_logs/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })

//福彩3D遗漏
export const fetchFc3dLotteryLogsOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/fc3d_lottery_logs/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}

//福彩排列3D冷热
export const fetchFcpl3dLotteryLogsColdHot = ({ limit }) =>
  request({
    url: `/api/fc_pl3d_lottery_logs/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })

//福彩排列33D遗漏
export const fetchFcpl3dLotteryLogsOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/fc_pl3d_lottery_logs/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}

/*************** 快速彩 *******************/

//波场3秒彩票冷热
export const fetchLotteryLogsColdHot = ({ limit }) =>
  request({
    url: `/api/block_logs/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })

//波场3秒彩票遗漏
export const fetchLotteryLogsOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/block_logs/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
//波场6秒彩票冷热
export const fetchLotteryLog101sColdHot = ({ limit }) =>
  request({
    url: `/api/lottery_log101s/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })

//波场6秒彩票遗漏
export const fetchLotteryLog101sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lottery_log101s/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}
//波场15秒彩票冷热
export const fetchLotteryLog125sColdHot = ({ limit }) =>
  request({
    url: `/api/lottery_log125s/cold_hot_nums?limit=${limit}`,
    isLoading,
    loadError: setError
  })

//波场15秒彩票遗漏
export const fetchLotteryLog125sOmission = (filters = {}) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/lottery_log125s/omission?limit=100&${qs}`,
    loadError: setError,
    isLoading
  })
}

/*************** 追号相关 *******************/
export const cancelLotteryBet = web_bet_id =>
  request({
    url: `/api/web_bets/lott/cancel/${web_bet_id}`,
    options: {
      body: {},
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })
export const getLottPeriods = data =>
  request({
    url: `/api/web_bets/lott/periods`,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })
export const chaseLott = data =>
  request({
    url: `/api/web_bets/lott/chase_lott`,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })
export const fetchChaseLogs = ({ page = 1, limit = 200, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/web_bets/lott/chase_logs?${qs}`,
    loadError: setError,
    isLoading
  })
}
export const fetchChaseLogsTeam = ({ page = 1, limit = 200, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/web_bets/lott/team_chase_logs?${qs}`,
    loadError: setError,
    isLoading
  })
}
export const cancelLottChase = chase_order_no => {
  return request({
    url: `/api/web_bets/lott/cancel_chase`,
    options: {
      body: {
        chase_order_no
      },
      method: 'POST'
    },
    isLoading,
    loadError: setError
  })
}

/*************** 长龙投注相关 *******************/
//获取长龙信息
export const fetchLongDragonList = ({ len = 'games', category = 'all' }) => {
  return request({
    url: `/api/long_dragons/${len}/${category}?${queryString.stringify({
      top_conditions: JSON.stringify(
        (
          JSON.parse(window.localStorage.getItem('LongDragonCollect')) || []
        )?.map(s => {
          const _arr = s.split('_')
          return {
            game_id: Number(_arr[1]),
            rule_id: Number(_arr[2])
          }
        })
      )
    })}`,
    loadError: setError,
    isLoading
  })
}
//长龙下注
export const betLongDragon = body =>
  request({
    url: '/api/web_bets/lott/bulk',
    options: {
      body,
      method: 'POST'
    },
    isLoading: setBetLotteryLoading,
    loadError: setError,
    afterSuccess: profile
  })

//获取长龙信息
export const fetchLongDragonRank = ({ top_n = 20, dragon_type }) => {
  return request({
    url: `/api/long_dragons/ranking/top/${top_n}?${queryString.stringify({
      ...(dragon_type ? { dragon_type } : {})
    })}`,
    loadError: setError
    // isLoading
  })
}

//获取长龙投注记录（近期投注记录包含断过）
export const fetchLongDragonBetLogs = () => {
  const p = { page: 1, limit: 99, filters: {} }
  const qs = makeFilters({ ...p })
  return request({
    url: `/api/web_bets/long?${qs}`,
    loadError: setError,
    isLoading
  })
}

//获取长龙投注记录(当前长龙投注记录)
export const fetchLongDragonBetLogsCurrentLong = () => {
  const p = { page: 1, limit: 99, filters: {} }
  const qs = makeFilters({ ...p })
  return request({
    url: `/api/web_bets/current_long?${qs}`,
    loadError: setError,
    isLoading
  })
}
