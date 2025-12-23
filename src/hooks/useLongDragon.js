import { useContext, useCallback, useEffect, useMemo, useState } from 'react'
import WsContext from 'helpers/WsContext'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchLongDragonBetLogsCurrentLong,
  fetchLongDragonBetLogs,
  fetchLongDragonList,
  betLongDragon,
  fetchLongDragonRank
} from 'slices/lottery'
import { Toast } from 'antd-mobile'
import useSoundEffects from 'hooks/useSoundEffects'
import { CURRENCY_BALANCE } from 'enum'
import { Decimal } from 'decimal.js'
import { APP_NAME } from 'constants.js'
import { profile } from 'slices/user'
import { setShowModal } from 'slices/ui'

const lenMap = {
  games: { title: '全部长龙', key: 'games' },
  long3: { title: '连3', key: 'long3' },
  long4: { title: '连4', key: 'long4' },
  long5: { title: '连5', key: 'long5' },
  long6: { title: '连6', key: 'long6' },
  long7: { title: '连7', key: 'long7' },
  long8: { title: '连8', key: 'long8' },
  long9: { title: '连9', key: 'long9' }
}
const categoryMap = {
  all: { title: '全部游戏', key: 'all' },
  ssc: { title: '时时彩', key: 'ssc' },
  ffc: { title: '分分彩', key: 'ffc' },
  pk10: { title: 'PK10', key: 'pk10' }
}

const betOptionsMap = {
  单双: ['单', '双'],
  大小: ['大', '小'],
  龙虎斗: ['龙', '虎'],
  龙虎和: ['龙', '虎', '和']
}

const initialFilters = {
  len: 'games',
  category: 'all'
}

//金额和倍数
const amountUnitList = [
  { label: '2元', value: '2' },
  { label: '2角', value: '0.2' },
  { label: '2分', value: '0.02' },
  { label: '2厘', value: '0.002' },
  { label: '1元', value: '1' },
  { label: '1角', value: '0.1' },
  { label: '1分', value: '0.01' },
  { label: '1厘', value: '0.001' }
]
const multipleList = [2, 5, 10, 20, 50, 100]
const quickAmountList = [
  { label: '1/4', value: 0.25 },
  { label: '1/3', value: 0.33 },
  { label: '1/2', value: 0.5 },
  { label: '梭哈', value: 1 }
]

export default props => {
  const { timeDiff, message } = useContext(WsContext)
  const dispatch = useDispatch()
  const { isBetLotteryLoading } = useSelector(state => state.lottery)
  const { currency } = useSelector(state => state.wallet)
  const user = useSelector(state => state.user)
  const { account, isAuthenticated, f_game } = user
  const longDragonFixedAmount = useMemo(
    () =>
      f_game?.['999']?.[currency]?.fixed_amount
        ?.split(',')
        ?.filter(s => s !== '')
        ?.map(s => Number(s)) || [2, 10, 100, 200, 500],
    [f_game, currency]
  )
  //排行榜数据
  const [ranking, setRanking] = useState([])
  const fetchRankData = useCallback(async () => {
    try {
      const res = await dispatch(
        fetchLongDragonRank({
          top_n: 20
        })
      )
      setRanking(res?.data?.ranking || [])
    } catch (error) {
      Toast.fail(error?.message, 2)
    } finally {
    }
  }, [dispatch])
  useEffect(() => {
    fetchRankData()
  }, [fetchRankData])
  //注单记录
  const [betLogsMap, setBetLogsMap] = useState({})
  const [betLogsList, setBetLogsList] = useState([])
  const { ruleMap, lotteryGamesMap } = useSelector(state => state.lottery)
  const searchRuleInfo = useCallback(
    (game_name, rule_name) =>
      ruleMap?.[lotteryGamesMap?.[game_name]?.group_rule]?.[rule_name],
    [lotteryGamesMap, ruleMap]
  )
  const fetchBetLogsData = useCallback(async () => {
    if (!isAuthenticated) return
    try {
      const res = await dispatch(fetchLongDragonBetLogsCurrentLong())
      const _arr = res.data || []
      setBetLogsMap(
        _arr.reduce((pre, cur) => {
          const _rule = searchRuleInfo(
            cur.game_name,
            cur?.bet_content?.bet_content?.rule_full_name
          )
          const key = `${cur.game_name}_${cur.game_id}_${_rule.id}`
          if (key in pre) {
            pre[key].push(cur)
          } else {
            pre[key] = [cur]
          }
          return pre
        }, {})
      )
      setBetLogsList(_arr)
    } catch (error) {
      Toast.fail(error?.message, 2)
    } finally {
    }
  }, [dispatch, searchRuleInfo, isAuthenticated])
  useEffect(() => {
    fetchBetLogsData()
  }, [fetchBetLogsData])

  const [recentlyBetLogsList, setRecentlyBetLogsList] = useState([])
  const fetchRecentlyBetLogsData = useCallback(async () => {
    if (!isAuthenticated) return
    try {
      const res = await dispatch(fetchLongDragonBetLogs())
      setRecentlyBetLogsList(res.data || [])
    } catch (error) {
      Toast.fail(error?.message, 2)
    } finally {
    }
  }, [dispatch, isAuthenticated])
  useEffect(() => {
    fetchRecentlyBetLogsData()
  }, [fetchRecentlyBetLogsData])

  //长龙数据
  const [filters, setFilters] = useState(initialFilters)
  const setFilterValue = (field, value) => {
    if (value === null) {
      setFilters(prevFilters => {
        const newFilters = { ...prevFilters }
        delete newFilters[field]
        return {
          ...newFilters
        }
      })
    } else {
      setFilters(prevFilters => ({
        ...prevFilters,
        [field]: value
      }))
    }
  }
  const setFilterValues = updates => {
    setFilters(prevFilters => {
      const newFilters = { ...prevFilters }
      for (const [field, value] of Object.entries(updates)) {
        if (value === null) {
          delete newFilters[field]
        } else {
          newFilters[field] = value
        }
      }
      return newFilters
    })
  }
  const resetFilters = (data = {}) => {
    setFilters({ ...initialFilters, ...data })
  }
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const getBetKey = useCallback(
    (item, value) =>
      `${item.game_name}_${item.game_id}_${item.rule_id}_${value}`,
    []
  )
  const formatBetKey = useCallback(key => {
    const [game_name, game_id, rule_id, bet_content] = key.split('_')
    return {
      game_name,
      game_id,
      rule_id,
      bet_content
    }
  }, [])
  //过滤掉当前已经没有数据的下注项和收藏
  const cleanedBetListAndCollectList = useCallback(
    dataList => {
      const listAllBetsMap = dataList.reduce(
        (pre, cur) => ({
          ...pre,
          ...betOptionsMap[cur.dragon_type]?.reduce(
            (p, c) => ({
              ...p,
              [getBetKey(cur, c)]: cur
            }),
            {}
          )
        }),
        {}
      )
      //过滤掉当前已经没有数据的投注项
      setBetList(o => o.filter(s => Boolean(listAllBetsMap[s])))
      const listGameRuleMap = dataList.reduce(
        (pre, cur) => ({
          ...pre,
          [`${cur.game_name}_${cur.game_id}_${cur.rule_id}`]: cur
        }),
        {}
      )
      // 过滤掉当前已经没有数据的收藏项
      setCollectList(o => {
        const newArr = o.filter(s => Boolean(listGameRuleMap[s]))
        window.localStorage.setItem('LongDragonCollect', JSON.stringify(newArr))
        return newArr
      })
    },
    [getBetKey]
  )

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const res = await dispatch(fetchLongDragonList(filters))
      setResult(res.data)
      cleanedBetListAndCollectList(res.data?.dragons || [])
    } catch (error) {
      Toast.fail(error?.message, 2)
    } finally {
      setLoading(false)
    }
  }, [filters, dispatch, cleanedBetListAndCollectList])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  //更新
  useEffect(() => {
    if (message.type === 'long_dragon_update') {
      fetchData()
      fetchRankData()
      fetchBetLogsData()
      fetchRecentlyBetLogsData()
    }else if (message.type === 'web_bet.combo_net_amount') {
      dispatch(profile()).catch(console.warn)
      if (Number(message?.net_amount) > 0) {
        playSound('ld')
        // Toast.info(<LotteryDraw item={message} />, 4)
        dispatch(
          setShowModal({
            type: 'HashLotteryDraw',
            extra: {
              item: message,
              duration: 4000
            }
          })
        )
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [message])
  const [betList, setBetList] = useState([])

  const handleSelectBet = useCallback(
    (item, value) => {
      const betKey = getBetKey(item, value)
      setBetList(o =>
        o.includes(betKey) ? o.filter(s => s !== betKey) : [...o, betKey]
      )
    },
    [getBetKey]
  )

  const [collectList, setCollectList] = useState(
    JSON.parse(window.localStorage.getItem('LongDragonCollect')) || []
  )
  const toggleCollect = useCallback(s => {
    setCollectList(o => {
      const _key = `${s.game_name}_${s.game_id}_${s.rule_id}`
      const isCollect = o.includes(_key)
      const newArr = isCollect ? o.filter(j => j !== _key) : [_key, ...o]
      window.localStorage.setItem('LongDragonCollect', JSON.stringify(newArr))
      return newArr
    })
    setTimeout(()=>{
      fetchData()
    },10)
  }, [fetchData])
  const formatList = useMemo(
    () =>
      (result?.dragons || [])
        ?.map(s => {
          const _key = `${s.game_name}_${s.game_id}_${s.rule_id}`
          const _item = {
            ...s,
            betLogsList: betLogsMap[_key] || [],
            isCollect: collectList?.includes(_key)
          }
          return _item
        }),
    [result, betLogsMap, collectList]
  )
  const { playSound } = useSoundEffects()
  const [amountUnit, setAmountUnit] = useState('1')
  const [multiple, setMultiple] = useState(1)
  const handleInitState = useCallback(() => {
    setBetList([])
    setAmountUnit('1')
  }, [])
  const balance = useMemo(() => account[CURRENCY_BALANCE[currency]] || '0.00', [
    account,
    currency
  ])
  const betTotal = useMemo(() => betList.length || 0, [betList.length])
  //单注下注金额
  const singleBetAmount = useMemo(
    () => new Decimal(Number(multiple)).times(Number(amountUnit)).toNumber(),
    [amountUnit, multiple]
  )
  //总投注金额
  const betAmountTotal = useMemo(
    () => new Decimal(singleBetAmount).times(betTotal).toNumber(),
    [singleBetAmount, betTotal]
  )
  //模式
  const handleQuickAmount = useCallback(
    o => {
      playSound('click')
      if (!betTotal) {
        Toast.fail(`投注数为${betTotal}`, 2)
        return
      }
      if (balance <= 0) {
        Toast.fail(`余额不足`, 2)
        return
      }
      setAmountUnit(
        new Decimal(Number(balance))
          .times(Number(o.value))
          .div(Number(betTotal))
          .div(Number(multiple))
          .toDecimalPlaces(3, Decimal.ROUND_DOWN)
          .toNumber()
      )
    },
    [playSound, betTotal, balance, multiple, setAmountUnit]
  )
  const params = useMemo(
    () => ({
      bet_contents: Object.values(
        betList.reduce((pre, cur) => {
          const { game_id, rule_id, bet_content } = formatBetKey(cur)
          const betContentsItem = {
            rule_id: Number(rule_id),
            bet_content,
            amount_unit: Number(amountUnit),
            bets_nums: 1,
            multiple: Number(multiple),
            bet_amount: singleBetAmount
          }
          const _preBetContents = pre[game_id]?.bet_contents || []
          const paramsItem = {
            auto_type: APP_NAME,
            game_id: Number(game_id),
            currency: Number(currency),
            bet_multiple: [],
            bet_contents: [..._preBetContents, betContentsItem]
          }
          return {
            ...pre,
            [game_id]: paramsItem
          }
        }, {})
      )
    }),
    [betList, formatBetKey, currency, amountUnit, multiple, singleBetAmount]
  )
  const batchCollect = useCallback(arr => {
    setCollectList(o => {
      const newArr = [...new Set([...o,...arr])]
      window.localStorage.setItem('LongDragonCollect', JSON.stringify(newArr))
      return newArr
    })
    setTimeout(()=>{
      fetchData()
    },10)
  }, [fetchData])
  const handleSubmit = () => {
    if (isBetLotteryLoading) return
    dispatch(betLongDragon(params))
      .then(res => {
        batchCollect([...new Set(betList.map(s => s.slice(0, -2)))])
        playSound('bet')
        Toast.success('下注成功', 3)
        handleInitState()
        // setUpdateBetSlip(r => r + 1)
        fetchBetLogsData()
        fetchRecentlyBetLogsData()
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
  }
  const refresh = useCallback(() => {
    fetchData()
    fetchRankData()
    fetchBetLogsData()
    fetchRecentlyBetLogsData()
  }, [fetchData, fetchRankData, fetchBetLogsData, fetchRecentlyBetLogsData])

  const handleOpenQucikAmount = useCallback(() => {
    dispatch(
      setShowModal({
        type: 'GameSetModal',
        extra: {
          game_id: '999',
          limitTRX: Infinity,
          limitUSDT: Infinity,
          limitCNY: Infinity,
          fixed_amount: longDragonFixedAmount,
          maxLength: 10
        }
      })
    )
  }, [dispatch, longDragonFixedAmount])

  const isAllin = useMemo(() => {
    return (
      Number(Number(betAmountTotal)?.toFixed(2)) ===
        Number(Number(balance)?.toFixed(2)) && balance > 0
    )
  }, [balance, betAmountTotal])

  return {
    lenMap,
    categoryMap,
    betOptionsMap,
    timeDiff,
    filters,
    setFilterValue,
    setFilterValues,
    resetFilters,
    loading,
    ranking,
    // updateBetSlip,
    // setUpdateBetSlip,
    // updateCount,
    // setUpdateCount,
    result,
    list: formatList,
    betList,
    getBetKey,
    handleSelectBet,
    handleInitState,
    fetchData,
    betTotal,
    betAmountTotal,
    amountUnit,
    amountUnitList,
    setAmountUnit,
    multiple,
    multipleList,
    setMultiple,
    quickAmountList,
    handleQuickAmount,
    handleSubmit,
    isBetLotteryLoading,
    betLogsList,
    recentlyBetLogsList,
    toggleCollect,
    collectList,
    refresh,
    longDragonFixedAmount,
    handleOpenQucikAmount,
    isAllin
  }
}
