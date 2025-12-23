import { useState, useCallback, useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getLottPeriods, chaseLott } from 'slices/lottery'
import { Toast } from 'antd-mobile'
import { Decimal } from 'decimal.js'
import { setLocalCache, getLocalCache } from 'utils'

const tabData = [
  { label: '同倍追号', value: 'same_times' },
  { label: '翻倍追号', value: 'double' },
  { label: '利润率追号', value: 'profit_margin' }
]
const quick_periods = [5, 10, 15, 20]

//同倍追号
const generateSameTimes = ({
  singlePeriodTotalAmount,
  periodList,
  startMultiple
}) =>
  periodList
    .map((s, i) => ({
      bet_amount: new Decimal(Number(singlePeriodTotalAmount))
        .times(Number(startMultiple))
        .toNumber(),
      multiple: Number(startMultiple),
      periods: s.period,
      bet_time: s.start_time,
      active: true
    }))
    .reduce((pre, cur) => ({ ...pre, [cur.periods]: cur }), {})

//同倍追号
const generateDouble = ({
  singlePeriodTotalAmount,
  periodList,
  startMultiple,
  space,
  spaceMultiple
}) => {
  let multiplier = startMultiple
  let count = 0 // 用于计数间隔
  return periodList
    .map((s, i) => {
      if (count === Number(space)) {
        multiplier *= Number(spaceMultiple)
        count = 0
      }
      // 增加计数器
      count++
      const bet_amount = new Decimal(Number(singlePeriodTotalAmount))
        .times(Number(multiplier))
        .toNumber()
      return {
        bet_amount,
        multiple: multiplier,
        periods: s.period,
        bet_time: s.start_time,
        active: true
      }
    })
    .reduce((pre, cur) => ({ ...pre, [cur.periods]: cur }), {})
}
//盈利追号
const generateChasePlan = ({
  periodList,
  startMultiple,
  rate,
  odds,
  singlePeriodTotalAmount
}) => {
  let startMultiplier = startMultiple
  let totalInvestment = 0
  const chasePlan = []
  for (let i = 0; i < periodList.length; i++) {
    let currentMultiplier = startMultiplier
    while (true) {
      const betAmount = singlePeriodTotalAmount * currentMultiplier
      const potentialTotalInvestment = totalInvestment + betAmount

      const payout = betAmount * odds
      const profit = payout - potentialTotalInvestment
      const profitRate = (profit / potentialTotalInvestment) * 100

      if (profitRate >= rate) {
        totalInvestment = potentialTotalInvestment
        chasePlan.push({
          bet_amount: Number(betAmount?.toFixed(2)),
          multiple: Number(currentMultiplier),
          periods: periodList?.[i]?.period,
          bet_time: periodList?.[i]?.start_time,
          active: true
        })
        startMultiplier = currentMultiplier
        break
      }
      const requiredProfit = (rate / 100) * potentialTotalInvestment
      const approximateMultiplier =
        (requiredProfit + totalInvestment) /
        (singlePeriodTotalAmount * odds - singlePeriodTotalAmount)
      currentMultiplier = Math.max(
        currentMultiplier + 1,
        Math.floor(approximateMultiplier) + 1
      )
    }
  }

  return chasePlan.reduce((pre, cur) => ({ ...pre, [cur.periods]: cur }), {})
}

const genMap = {
  same_times: generateSameTimes,
  double: generateDouble,
  profit_margin: generateChasePlan
}

const getItemMinOdds = (rule, lott_odds) => {
  const _min_odds = Math.min(...rule?.odds?.split('|'))
  //自身降水
  const pump_rate = new Decimal(2000)
    .minus(new Decimal(lott_odds))
    .div(new Decimal(2000))

  if (rule.allow_extra_pump) {
    return new Decimal(1)
      .minus(new Decimal(rule.extra_pump_rate))
      .minus(pump_rate)
      .times(new Decimal(_min_odds))
      .toNumber()
  }
  return new Decimal(1)
    .minus(pump_rate)
    .times(new Decimal(_min_odds))
    .toNumber()
}

export default ({ publicState }) => {
  const { data } = publicState
  const { ruleMap } = useSelector(state => state.lottery)
  const _ruleMap = useMemo(() => ruleMap[data?.group_rule] || {}, [
    data.group_rule,
    ruleMap
  ])
  const { lott_odds } = useSelector(state => state.agent)
  const [tab, setTab] = useState(tabData[0])
  const generateFn = useMemo(() => genMap[tab.value], [tab.value])
  //号码
  const bet_contents = useMemo(() => getLocalCache('ChaseNumberCode') || [], [])

  //单期追号单倍总金额
  const singlePeriodTotalAmount = useMemo(
    () =>
      bet_contents
        .reduce(
          (pre, cur) => pre.plus(new Decimal(cur.bet_amount)),
          new Decimal(0)
        )
        .toNumber(),
    [bet_contents]
  )

  //最低赔率
  const odds = useMemo(
    () =>
      bet_contents.reduce(
        (pre, cur) =>
          Math.min(pre, getItemMinOdds(_ruleMap?.[cur?.full_name], lott_odds)),
        Infinity
      ),
    [bet_contents, _ruleMap, lott_odds]
  )
  const game_id = publicState?.data?.id
  const { setUpdateBetSlip } = publicState
  const { currency } = useSelector(state => state.wallet)
  const [startPeriodOptions, setStartPeriodOptions] = useState([])

  const [allPeriods, setAllPeriod] = useState([])
  const [startPeriod, setStartPeriod] = useState(null)
  const [periodsCount, setPeriodsCount] = useState(quick_periods[0])
  const [startMultiple, setStartMultiple] = useState(1)

  const [space, setSpace] = useState(1)
  const [spaceMultiple, setSpaceMultiple] = useState(1)
  const [rate, setRate] = useState(3)

  const dispatch = useDispatch()
  //获取期号组
  const fetchStartPeriodOptions = useCallback(async () => {
    try {
      const res = await dispatch(getLottPeriods({ game_id, num_periods: 120 }))
      const _list = res.data || []
      setAllPeriod(_list)
      setStartPeriodOptions(_list?.slice(0, 50))
      setStartPeriod(_list[0]?.period || null)
    } catch (error) {
      Toast.fail(error?.message, 2)
    }
  }, [dispatch, game_id])

  useEffect(() => {
    fetchStartPeriodOptions()
  }, [fetchStartPeriodOptions])

  const initialFilters = {
    strategies: {
      bet_contents: bet_contents.map(({ full_name, ...s }) => ({
        ...s,
        rule_full_name: full_name
      })),
      bet_multiple: {}
    },
    cancel_expired_bets: getLocalCache('cancel_expired_bets') || false,
    win_auto_stop: getLocalCache('win_auto_stop') || false,
    game_id,
    currency: Number(currency)
  }
  const [filters, setFilters] = useState(initialFilters)
  const setFilterValue = (field, value) => {
    if (value === null) {
      delete filters[field]
      setFilters({ ...filters })
    } else {
      setFilters({ ...filters, [field]: value })
    }
  }

  useEffect(() => {
    setFilterValue('currency', currency)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency])

  useEffect(() => {
    setFilterValue('game_id', game_id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game_id])

  //生成单号
  const generateOrder = () => {
    if (
      bet_contents?.filter(s => s.bet_amount > s.min_single_bet_bonus)
        ?.length &&
      tab.value === 'profit_margin'
    ) {
      Toast.fail('您设置的参数无法达到盈利，请重新设置')
      return
    }
    const startIndex = allPeriods.findIndex(s => s.period === startPeriod)
    const periodList = allPeriods?.slice(startIndex, startIndex + Number(periodsCount))
    setFilterValue('strategies', {
      ...filters.strategies,
      bet_multiple: generateFn({
        singlePeriodTotalAmount,
        periodList,
        startMultiple,
        space,
        spaceMultiple,
        rate,
        odds
      })
    })
  }

  const resetOrder = () => {
    setFilterValue('strategies', initialFilters.strategies)
  }

  useEffect(() => {
    resetOrder()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab.value])
  const orderList = useMemo(
    () => Object.values(filters.strategies.bet_multiple || {}),
    [filters.strategies.bet_multiple]
  )
  //   总金额
  const amountTotal = useMemo(
    () =>
      orderList
        .reduce(
          (pre, cur) =>
            cur?.active ? pre.plus(new Decimal(cur.bet_amount)) : pre,
          new Decimal(0)
        )
        .toNumber(),
    [orderList]
  )
  //总期数
  const activeTotal = useMemo(
    () => orderList.reduce((pre, cur) => (cur?.active ? pre + 1 : pre), 0),
    [orderList]
  )
  //激活/关闭 某期
  const toggleOrderActive = (periods, bool) => {
    setFilterValue('strategies', {
      ...filters.strategies,
      bet_multiple: {
        ...filters.strategies.bet_multiple,
        [periods]: {
          ...filters.strategies.bet_multiple[periods],
          active: bool
        }
      }
    })
  }
  //中奖后停止追号
  const checkAutoStop = (periods, bool) => {
    const v = !filters.win_auto_stop
    setLocalCache('win_auto_stop', v)
    setFilterValue('win_auto_stop', v)
  }
  //自动过滤过期号
  const checkCancelExpiredBets = (periods, bool) => {
    const v = !filters.cancel_expired_bets
    setLocalCache('cancel_expired_bets', v)
    setFilterValue('cancel_expired_bets', v)
  }
  //chaseLott 开始追号
  const [loading, setLoading] = useState(false)
  const fetchChaseLott = (sucCb, failCb) => {
    if (loading) return
    setLoading(true)
    dispatch(chaseLott(filters))
      .then(res => {
        Toast.success(res?.message, 1)
        sucCb && sucCb(res)
        setUpdateBetSlip && setUpdateBetSlip(r => r + 1)
      })
      .catch(error => {
        Toast.fail(error?.message, 2)
        failCb && failCb(error)
      })
      .finally(() => {
        setLoading(false)
      })
  }

  return {
    startPeriodOptions,
    tabData,
    tab,
    setTab,
    quick_periods,
    periodsCount,
    setPeriodsCount,
    startMultiple,
    setStartMultiple,
    space,
    setSpace,
    spaceMultiple,
    setSpaceMultiple,
    rate,
    setRate,
    startPeriod,
    setStartPeriod,
    filters,
    setFilterValue,
    generateOrder,
    orderList,
    amountTotal,
    activeTotal,
    toggleOrderActive,
    checkAutoStop,
    checkCancelExpiredBets,
    fetchChaseLott,
    loading,
    resetOrder,
    fetchStartPeriodOptions
  }
}
