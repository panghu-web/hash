import { createSlice } from '@reduxjs/toolkit'
import request from '../utils/request'
import { makeFilters } from '../utils/utils'
import CONFIG from 'config'
import queryString from 'query-string'
import { profile } from 'slices/user'
import { hashGame } from 'data/home'
import { loadState } from 'storage/localStorage'
import { SECURITY_QUESTIONS_MAPS } from 'enum'

const niuniu_map = {
  五张牛牛: [1, 10],
  牛牛玩法: [1, 10]
}

// 递归查找父游戏配置（通过children匹配）
const findParentConfig = gameName => {
  for (const [parentName, parentConfig] of Object.entries(hashGame)) {
    if (parentConfig.children && parentConfig.children[gameName]) {
      return {
        parentName,
        parentConfig,
        childConfig: parentConfig.children[gameName]
      }
    }
  }
  return null
}

const initialState = {
  loading: false,
  error: null,
  data: [],
  trendData: [],
  hashGameMap: hashGame,
  loaded: false,
  is_agent: false,
  is_promote_view: false,
  telegram_kf: '',
  online_kf: '',
  bot_url: '',
  bot_id: '',
  redirect_url: '',
  bot_username: '',
  tg_url: '', // 红包群跳转链接
  red_envelope_center: false, // 红包群开关 是否开启
  spectatorGroup: CONFIG.spectatorGroup || '',
  officialChannel: CONFIG.officialChannel,
  domain: '',
  stat_code: '',
  reserve: 0,
  prizePool: 0,
  profitReal: [],
  profit: [],
  exchange: {
    address: '',
    trx_rate: 0,
    u_rate: 0
  },
  exchangeBalance: {
    // c_ug_ex_enable: true,
    // u_cg_ex_enable: true
  },
  security_questions: Object.keys(SECURITY_QUESTIONS_MAPS),
  android_download_url: '',
  easy_android_download_url: '',
  ios_download_url: '',
  // ai短链
  ai_quantified_short_links: '',
  ai_quantifies_long_links: '',
  pc_app_download_link: '',
  on_hook_software_download_link: '',
  // 马甲包
  vest_bag_name: '',
  vest_bag_icon: '',
  //接口参数是否加密 todo
  // is_encrypt: Boolean(localStorage.getItem('IS_ENCRYPT'))
  is_encrypt: null,
  user_bet_disabled: false,
  kf: {
    telegram_kf: '',
    online_kf: '' // kk客服地址
  },
  country: '',
  is_flow_job: false,
  app_download_enabled: false
}

const s = createSlice({
  name: 'hash',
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
    setBets: (state, action) => {
      state.data = action.payload.data
    },
    setTrendBets: (state, action) => {
      state.trendData = action.payload.data
    },
    setSiteInfo: (state, action) => {
      const {
        is_agent,
        stat_code,
        is_promote_view,
        telegram_kf,
        // online_kf,
        bot_url,
        tg_url,
        red_envelope_center,
        android_download_url,
        easy_android_download_url,
        ios_download_url,
        ai_quantified_short_links,
        ai_quantifies_long_links,
        pc_app_download_link,
        on_hook_software_download_link,
        vest_bag_download_url,
        vest_bag_name,
        vest_bag_icon,
        is_encrypt,
        user_bet_disabled,
        country,
        is_flow_job,
        app_download_enabled
      } = action.payload
      state.bot_url = CONFIG.bot_url || bot_url
      state.kf.telegram_kf = telegram_kf
      // state.kf.online_kf = online_kf
      state.is_promote_view = is_promote_view
      state.is_agent = is_agent
      state.stat_code = stat_code
      state.domain = is_agent
        ? window.location.host.toLocaleUpperCase()
        : CONFIG.domain.toLocaleUpperCase()
      state.tg_url = tg_url
      state.red_envelope_center = red_envelope_center
      state.android_download_url = android_download_url
      state.easy_android_download_url = easy_android_download_url
      state.ios_download_url = ios_download_url
      state.ai_quantified_short_links = ai_quantified_short_links
      state.ai_quantifies_long_links = ai_quantifies_long_links
      state.pc_app_download_link = pc_app_download_link
      state.on_hook_software_download_link = on_hook_software_download_link
      state.vest_bag_download_url = vest_bag_download_url
      state.vest_bag_name = vest_bag_name
      state.vest_bag_icon = vest_bag_icon
      state.is_encrypt = is_encrypt
      localStorage.setItem('IS_ENCRYPT', is_encrypt)
      state.user_bet_disabled = user_bet_disabled
      state.country = country
      state.is_flow_job = is_flow_job
      state.app_download_enabled = app_download_enabled
    },
    setHashBots: (state, action) => {
      const { name, bot_id, domain } = action.payload.data || {}
      state.redirect_url = domain
      state.bot_id = bot_id
      state.bot_username = name
    },
    setReserve: (state, action) => {
      state.reserve = action.payload.balance
    },
    setPrizePool: (state, action) => {
      state.prizePool = action.payload.balance
    },
    setGamesMap: (state, action) => {
      const preloadedState = loadState()
      const hash_odds = preloadedState?.agent?.hash_odds || 1950
      const _hash_odds = hash_odds / 1000
      const { data } = action.payload

      // 工具函数：格式化 fixed_amount
      const formatFixedAmount = fixed_amount => {
        return (
          fixed_amount
            ?.split(',')
            ?.filter(s => s !== '')
            ?.map(s => Number(s)) || []
        )
      }

      // 工具函数：构建限额信息
      const buildLimitInfo = item => ({
        scopeUSDT: `${item.web_amount_min || 0} USDT`,
        scopeTRX: `${item?.web_trx_amount_min || 0} TRX`,
        scopeCNY: `${item.web_cny_amount_min || 0} CNY`,
        limitStartUSDT: item.web_amount_min || 0,
        limitStartTRX: item.web_trx_amount_min || 0,
        limitStartCNY: item.web_cny_amount_min || 0,
        limitUSDT: item.web_amount_max || 0,
        limitTRX: item.web_trx_amount_max || 0,
        limitCNY: item.web_cny_amount_max || 0,
        transferScopeUSDT: `${item.amount_min || 0} USDT`,
        transferScopeTRX: `${item.trx_amount_min || 0} TRX`,
        transferLimitStartUSDT: item.amount_min || 0,
        transferLimitStartTRX: item.trx_amount_min || 0,
        transferLimitUSDT: item.amount_max || 0,
        transferLimitTRX: item.trx_amount_max || 0
      })

      // 工具函数：计算赔率
      const calculateOdds = itemName => {
        if (niuniu_map?.[itemName]) {
          return `${niuniu_map[itemName].join('-')} x`
        }
        return itemName === '幸运庄闲' ? `${_hash_odds}-8 x` : `${_hash_odds} x`
      }

      // 用于存储有children的父游戏
      const parentGamesTemp = {}

      // 第一步：处理所有游戏数据，区分子游戏和普通游戏
      const normalGames = data
        .map(s => {
          const item = { ...s.game, address: s.address }

          // 检查是否为子游戏
          const parentInfo = findParentConfig(item.name)
          if (parentInfo) {
            const { parentName, parentConfig, childConfig } = parentInfo

            // 构建子游戏数据
            const childData = {
              ...childConfig,
              ...item,
              game_id: item.id,
              fixed_amount: formatFixedAmount(item.fixed_amount)
            }

            // 初始化父游戏（仅在首次时）
            if (!parentGamesTemp[parentName]) {
              parentGamesTemp[parentName] = {
                ...parentConfig,
                game_name: parentName,
                name: parentConfig.name,
                children: [],
                game_id: item.id,
                ...buildLimitInfo(item),
                fixed_amount: childData.fixed_amount,
                isHashGame: true,
                odds: `${_hash_odds} x`,
                address: item.address
              }
            }

            // 添加子游戏到父游戏的 children（不排序，保留原始顺序）
            parentGamesTemp[parentName].children.push(childData)

            return null // 子游戏不作为独立游戏
          }

          // 构建普通游戏数据
          const _item = hashGame[item.name] || {}
          return {
            ..._item,
            ...item,
            game_id: item.id,
            name: _item.name,
            ...buildLimitInfo(item),
            fixed_amount: formatFixedAmount(item.fixed_amount),
            isHashGame: true,
            odds: calculateOdds(item.name)
          }
        })
        .filter(Boolean) // 过滤掉 null（子游戏）

      // 第二步：对每个父游戏的 children 按照原始配置顺序排序
      Object.values(parentGamesTemp).forEach(parentGame => {
        if (parentGame.children && parentGame.children.length > 1) {
          const parentConfig = hashGame[parentGame.game_name]
          if (parentConfig && parentConfig.children) {
            // 获取原始配置的子游戏顺序
            const childrenOrder = Object.keys(parentConfig.children)
            // 按照原始顺序排序
            parentGame.children.sort((a, b) => {
              const indexA = childrenOrder.indexOf(a.game_name)
              const indexB = childrenOrder.indexOf(b.game_name)
              return indexA - indexB
            })
          }
        }
      })

      // 第三步：合并父游戏和普通游戏，并添加 search_game 和 getRealGameName
      const allGames = normalGames
        .concat(Object.values(parentGamesTemp))
        .sort((a, b) => a.sort - b.sort)
        .reduce((pre, cur) => {
          // 根据 type 去重
          if (!pre.find(s => s.type === cur.type)) {
            // 添加 search_game 属性
            if (Array.isArray(cur.children) && cur.children.length > 0) {
              // 有 children：使用 game_name_in
              const gameNames = cur.children
                .map(child => child.game_name)
                .filter(Boolean)
              cur.search_game = { game_name_in: gameNames }
            } else {
              // 无 children：使用 game_name
              cur.search_game = { game_name: cur.game_name || null }
            }

            // 添加 getRealGameName 方法
            cur.getRealGameName = () => {
              if (Array.isArray(cur.children) && cur.children.length > 0) {
                const gameNames = cur.children
                  .map(child => child.game_name)
                  .filter(Boolean)
                return { game_name_in: gameNames }
              }
              return { game_name: cur.game_name || null }
            }

            // 添加 isFusionModel 标识（判断是否为融合游戏）
            cur.isFusionModel =
              Array.isArray(cur.children) && cur.children.length > 0

            pre.push(cur)
          }
          return pre
        }, [])

      // 第四步：转换为 map 格式
      state.hashGameMap = allGames.reduce(
        (pre, cur) => ({
          ...pre,
          [cur.game_name]: cur
        }),
        {}
      )

      state.loaded = true
    },
    setProfitReal: (state, action) => {
      state.profitReal = action.payload.data
    },
    setProfit: (state, action) => {
      state.profit = action.payload.data
    },
    setExchange: (state, action) => {
      state.exchange = { ...state.exchange, ...action.payload }
    },
    setExchangeBalance: (state, action) => {
      state.exchangeBalance = { ...state.exchangeBalance, ...action.payload }
    },
    setSecurityQuestions: (state, action) => {
      state.security_questions = action.payload?.data?.questions || []
    },
    setOutSiteInfo: (state, action) => {
      state.kf.online_kf = action.payload?.url || ''
    }
  }
})
const { actions, reducer } = s
export default reducer
export const {
  setProfitReal,
  setProfit,
  setBets,
  setTrendBets,
  setGamesMap,
  isLoading,
  setError,
  clearError,
  setSiteInfo,
  setHashBots,
  setReserve,
  setPrizePool,
  setExchange,
  setExchangeBalance,
  setSecurityQuestions,
  setOutSiteInfo
} = actions

//我的走势 页面投注
export const fetchWebBetsTrend = ({ page = 1, limit = 100, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/web_bets/i/trend?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded: setTrendBets
  })
}
//我的走势 转账投注
export const fetchBetsTrend = ({ page = 1, limit = 100, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/user_bets/i/trend?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded: setTrendBets
  })
}

//投注记录and中奖记录
export const fetchBets = ({ page = 1, limit = 200, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/user_bets?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded: setBets
  })
}

export const fetchBetsTeam = ({ page = 1, limit = 200, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/user_bets/team?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded: setBets
  })
}

export const fetchWebBets = ({ page = 1, limit = 20, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/web_bets/?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded: setBets
  })
}
export const fetchWebBetsTeam = ({ page = 1, limit = 200, filters }) => {
  const qs = makeFilters({ filters, page, limit })
  return request({
    url: `/api/web_bets/team/?${qs}`,
    loadError: setError,
    isLoading,
    dataLoaded: setBets
  })
}
//非彩票
export const fetchNotLotteryLogs = (params = {}) => {
  return request({
    url: `/api/block_logs/trend/${params?.game_id}?${queryString.stringify({
      page: 1,
      limit: 100
    })}`,
    loadError: setError,
    isLoading
  })
}
// 波场3秒区块
export const fetchLotteryLogs = (params = {}) => {
  return request({
    url: `/api/block_logs?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}
//波场6秒区块
export const fetchLotteryLog101s = (params = {}) => {
  return request({
    url: `/api/lottery_log101s?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}
//波场15秒区块
export const fetchLotteryLog25s = (params = {}) => {
  return request({
    url: `/api/lottery_log125s?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}
//30秒彩单双彩票
export const fetchLotteryLog05s = (params = {}) => {
  return request({
    url: `/api/lottery_log05s?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}
//一分彩单双彩票
export const fetchLotteryLog1s = (params = {}) => {
  return request({
    url: `/api/lottery_logs?${queryString.stringify({
      page: 1,
      limit: 100,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}
//三分彩单双彩票
export const fetchLotteryLog3s = (params = {}) => {
  return request({
    url: `/api/lottery_log3s?${queryString.stringify({
      page: 1,
      limit: 100,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}
//五分彩单双彩票
export const fetchLotteryLog5s = (params = {}) => {
  return request({
    url: `/api/lottery_log5s?${queryString.stringify({
      page: 1,
      limit: 100,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}
//30秒彩单双彩票03s
export const fetchLotteryLog05s03s = (params = {}) => {
  return request({
    url: `/api/lottery_log033s?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}
//一分彩单双彩票03s
export const fetchLotteryLog1s03s = (params = {}) => {
  return request({
    url: `/api/lottery_log103s?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}
//三分彩单双彩票03s
export const fetchLotteryLog3s03s = (params = {}) => {
  return request({
    url: `/api/lottery_log303s?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}
//五分彩单双彩票03s
export const fetchLotteryLog5s03s = (params = {}) => {
  return request({
    url: `/api/lottery_log503s?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

// 融合游戏 9s
export const fetchLotteryLog115s = (params = {}) => {
  return request({
    url: `/api/lottery_log115s?${queryString.stringify({
      page: 1,
      limit: 100,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

//波场24小时彩票
export const fetchLotteryLog2403s = (params = {}) => {
  return request({
    url: `/api/lottery_log2403s?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

export const fetchEthBlockLogs = (params = {}) => {
  return request({
    url: `/api/eth_block_logs/?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

export const fetchEthLotteryLogs = (params = {}) => {
  return request({
    url: `/api/eth_lottery_logs/?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

export const fetchEthLotteryLog3s = (params = {}) => {
  return request({
    url: `/api/eth_lottery_log3s/?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

export const fetchEthLotteryLog5s = (params = {}) => {
  return request({
    url: `/api/eth_lottery_log5s/?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

export const fetchBscLotteryLogs = (params = {}) => {
  return request({
    url: `/api/bsc_lottery_logs/?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

export const fetchBscLotteryLog3s = (params = {}) => {
  return request({
    url: `/api/bsc_lottery_log3s/?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

export const fetchBscLotteryLog5s = (params = {}) => {
  return request({
    url: `/api/bsc_lottery_log5s/?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

export const fetchTwLotteryLog5s = (params = {}) => {
  return request({
    url: `/api/tw_lottery_logs/?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

export const fetchFc3dLotteryLogs = (params = {}) => {
  return request({
    url: `/api/fc3d_lottery_logs/?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

export const fetchFcpl3dLotteryLogs = (params = {}) => {
  return request({
    url: `/api/fc_pl3d_lottery_logs/?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

export const fetchPl35LotteryLogs = (params = {}) => {
  return request({
    url: `/api/pl35_lottery_logs/?${queryString.stringify({
      page: 1,
      limit: 200,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

export const fetchLotteryLogsDsOneChart = (params = {}) => {
  return request({
    url: `/api/lottery_logs/ds/one/chart?${queryString.stringify({
      page: 1,
      limit: 150,
      ...params
    })}`,
    loadError: setError,
    isLoading
  })
}

//获取游戏列表
// export const fetchGames = () => request({
//   url: `/api/games`,
//   loadError: setError,
//   isLoading,
//   dataLoaded: setGamesMap
// })

export const fetchGames = () =>
  request({
    url: `/api/sites/wallets/${
      window.location.host.startsWith('localhost')
        ? CONFIG.site_dev_host
        : window.location.hostname
    }`,
    isLoading,
    loadError: setError,
    dataLoaded: setGamesMap
  })
export const fetchSiteInfo = () =>
  request({
    url: `/api/sites/info/${
      window.location.host.startsWith('localhost')
        ? CONFIG.site_dev_host
        : window.location.hostname
    }`,
    isLoading,
    loadError: setError,
    dataLoaded: setSiteInfo
  })

export const fetchOutSitekfInfo = (isLogin = false) =>
  request({
    url: isLogin ? '/api/recharges/bank/kf' : '/auth/bank/kf',
    options: {
      body: {},
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    dataLoaded: setOutSiteInfo
  })
export const fetchHashBots = () =>
  request({
    url: `/api/hash_bots/red_packet_bot`,
    isLoading,
    loadError: setError,
    dataLoaded: setHashBots
  })
export const fetchReserve = (address = CONFIG.reserve_address) =>
  request({
    url: `/api/wallets/balance?address=${address}`,
    // isLoading,
    loadError: setError,
    dataLoaded: setReserve
  })
export const fetchPrizePool = (address = CONFIG.prize_pool_address) =>
  request({
    url: `/api/wallets/balance?address=${address}`,
    // isLoading,
    loadError: setError,
    dataLoaded: setPrizePool
  })
//获取游戏记录汇总
export const fetchBetToal = ({ filters }) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/user_bets/total?${qs}`,
    loadError: setError,
    isLoading
  })
}

export const fetchBetToalTeam = ({ filters }) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/user_bets/total/team?${qs}`,
    loadError: setError,
    isLoading
  })
}

export const fetchWebBetTotal = ({ filters }) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/web_bets/total?${qs}`,
    loadError: setError,
    isLoading
  })
}

export const fetchWebBetTotalTeam = ({ filters }) => {
  const qs = makeFilters({ filters })
  return request({
    url: `/api/web_bets/total/team?${qs}`,
    loadError: setError,
    isLoading
  })
}

//测试ws数据
export const testWs = body =>
  request({
    url: `/api/user_bets/test/ws`,
    options: {
      body,
      method: 'POST'
    },
    beforeFetch: clearError,
    loadError: setError,
    isLoading
  })
//查询记录详情
export const fetchBillNo = id =>
  request({
    url: `/api/user_bets/bill_no/${id}`,
    beforeFetch: clearError,
    loadError: setError,
    isLoading
  })

export const fetchProfitReal = (per_page = 100) =>
  request({
    url: `/api/user_bets/profit/real?per_page=${per_page}`,
    // isLoading,
    loadError: setError,
    dataLoaded: setProfitReal
  })
export const fetchProfit = (profit_type = 'day', currency = 0) =>
  request({
    url: `/api/user_stats/profit?profit_type=${profit_type}&currency=${currency}`,
    // isLoading,
    loadError: setError,
    dataLoaded: setProfit
  })

export const fetchExchange = () =>
  request({
    url: `/api/exchange/trx`,
    isLoading,
    loadError: setError,
    dataLoaded: setExchange
  })
export const fetchExchangeBalance = () =>
  request({
    url: `/api/exchange/balance`,
    isLoading,
    loadError: setError,
    dataLoaded: setExchangeBalance
  })

export const exBalance = body =>
  request({
    url: `/api/users/i/ex_balance`,
    options: {
      body,
      method: 'POST'
    },
    beforeFetch: clearError,
    loadError: setError,
    isLoading,
    afterSuccess: profile
  })
export const exFlow = body =>
  request({
    url: `/api/users/i/ex_c_flow`,
    options: {
      body,
      method: 'POST'
    },
    beforeFetch: clearError,
    loadError: setError,
    isLoading,
    afterSuccess: profile
  })

export const fetchSecurityQuestions = () =>
  request({
    url: `/auth/security/questions`,
    isLoading,
    loadError: setError,
    dataLoaded: setSecurityQuestions
  })

// # 获取兑换汇率接口 固率
export const fetchExchangeRate = () =>
  request({
    url: `/api/exchange/fixed/rate`,
    isLoading,
    loadError: setError,
    dataLoaded: setExchangeBalance
  })

// # 固定汇率兑换接口 （存入 取出公用）
export const fetchExchangeFixed = (data = {}) =>
  request({
    url: `/api/users/i/ex/fixed_balance`,
    options: {
      body: data,
      method: 'POST'
    },
    isLoading,
    loadError: setError,
    afterSuccess: profile
  })
