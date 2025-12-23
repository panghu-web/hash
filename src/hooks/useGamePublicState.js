import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import useColdHotOmissionSet from 'hooks/useColdHotOmissionSet'
import useTrendChart from 'hooks/useTrendChart'
import useHashLotteryDrawData from 'hooks/useHashLotteryDrawData'
import { setLocalCache, getLocalCache } from 'utils'
import { navigate } from '@reach/router'
import { Decimal } from 'decimal.js'

const useGamePublicState = ({ data, pageTabList = [] }) => {
  const PLATE_TYPE = getLocalCache('PLATE_TYPE')
  const [plateType, setPlateType] = useState(PLATE_TYPE || 'official') // official   double_sided  make_numbers

  //官方盘：page Tab
  const PAGE_TAB = window.sessionStorage.getItem('PAGE_TAB')
  const [pageTab, setPageTab] = useState(
    pageTabList.includes(PAGE_TAB) ? PAGE_TAB : pageTabList[0] || 'bet'
  )
  useEffect(() => {
    window.sessionStorage.setItem('PAGE_TAB', pageTab)
  }, [pageTab])
  //官方盘：选中规则分组及规则
  const group_rule = data?.group_rule || ''
  const { ruleMap, groupMap } = useSelector(state => state.lottery)
  const _groupMap = useMemo(() => groupMap[group_rule], [group_rule, groupMap])
  const _ruleMap = useMemo(() => ruleMap[group_rule], [group_rule, ruleMap])
  const [group, setGroup] = useState(getLocalCache('GROUP'))
  const [game, setGame] = useState(getLocalCache('GAME'))
  //官方盘：常用玩法
  const FOOT_PRINTS_KEY = `${group_rule}_FOOT_PRINTS`
  const [footprints, setFootprints] = useState(
    getLocalCache(FOOT_PRINTS_KEY) || { name: '常用玩法', team: [] }
  )
  useEffect(() => {
    setFootprints(
      getLocalCache(FOOT_PRINTS_KEY) || { name: '常用玩法', team: [] }
    )
  }, [FOOT_PRINTS_KEY])
  //官方盘：更新默认规则分组
  useEffect(() => {
    _groupMap &&
      setGroup(
        _groupMap[group?.name] ||
          (footprints?.team?.length
            ? footprints
            : _groupMap['特码'] ||
              _groupMap['哈希玩法'] ||
              _groupMap['一星'] ||
              _groupMap['和值'] ||
              _groupMap['2.0模式'] ||
              Object.values(_groupMap)?.[0])
      )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [_groupMap, groupMap, footprints])
  //官方盘：更新默认规则
  useEffect(() => {
    if (!_ruleMap) return
    const _g =
      _ruleMap[game?.full_name] ||
      _ruleMap['特码A'] ||
      _ruleMap['尾数单双'] ||
      _ruleMap['一星定位胆'] ||
      _ruleMap['定位胆'] ||
      _ruleMap['快三和值'] ||
      _ruleMap['2.0模式-和值'] ||
      Object.values(_ruleMap)?.[0]
    setGame(_g)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [_ruleMap, ruleMap,footprints])
  //官方盘：更新默认规则缓存
  useEffect(() => {
    setLocalCache('GAME', game)
  }, [game])
  //官方盘：更新默认规则分组缓存
  useEffect(() => {
    setLocalCache('GROUP', group)
  }, [group])
  //走势图状态
  const trendChartState = useTrendChart({
    data,
    game
  })
  //实时区块数据（开奖结果）
  const { lotteryDrawData, updateCount } = useHashLotteryDrawData({
    data,
    recordTotal:
      ['/hashLotteryChart'].includes(window.location.pathname) ||
      ['chart', 'lottery_draw'].includes(pageTab)
        ? trendChartState.limit
        : (game?.full_name?.includes('龙虎') ||
            game?.full_name?.startsWith('单双') ||
            game?.full_name?.startsWith('大小') ||
            game?.full_name?.includes('-Vs-')) &&
          ['bet'].includes(pageTab)
        ? 100
        : 30
  })
  //冷热遗漏状态
  const coldHotOmissionState = useColdHotOmissionSet({ updateCount, data })
  //下注成功依赖
  const { lott_odds } = useSelector(state => state.agent)
  //  const pump_rate: Number(data.pump_rate)  //旧v6
  const pump_rate = useMemo(() => {
    if (!lott_odds) return 0
    let _rate = new Decimal(2000)
      .minus(new Decimal(lott_odds))
      .dividedBy(new Decimal(2000))
    if (typeof data?.pump_rate === 'number') {
      _rate = _rate.plus(new Decimal(data.pump_rate))
    }
    return _rate.toNumber()
  }, [data.pump_rate, lott_odds])
  const allow_extra_pump = game?.allow_extra_pump
  const extra_pump_rate = Number(game?.extra_pump_rate)
  //仅用于选号区显示的赔率不参与接口
  const formatShowOdds = useCallback(
    o => {
      const fullOdd = new Decimal(Number(o))
      if (!allow_extra_pump) {
        return new Decimal(1)
          .minus(new Decimal(pump_rate))
          .times(fullOdd)
          .toDecimalPlaces(3, Decimal.ROUND_DOWN)
          .toNumber()
      }
      return new Decimal(1)
        .minus(new Decimal(pump_rate))
        .minus(new Decimal(extra_pump_rate))
        .times(fullOdd)
        .toDecimalPlaces(3, Decimal.ROUND_DOWN)
        .toNumber()
    },
    [allow_extra_pump, extra_pump_rate, pump_rate]
  )
  useEffect(() => {
    if (!data?.game_name) navigate('/')
  }, [data])
  const [updateBetSlip, setUpdateBetSlip] = useState(1)

  return {
    data,
    game: game || {},
    setGame,
    group,
    setGroup,
    FOOT_PRINTS_KEY,
    footprints,
    setFootprints,
    lotteryDrawData,
    updateCount,
    coldHotOmissionState,
    updateBetSlip,
    setUpdateBetSlip,
    pageTab,
    setPageTab,
    trendChartState,
    plateType,
    setPlateType,
    formatShowOdds,
    pump_rate,
    allow_extra_pump,
    extra_pump_rate
  }
}
export default useGamePublicState
