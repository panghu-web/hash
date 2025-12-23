import { useCallback, useEffect, useMemo, useState } from 'react'
import { useDispatch } from 'react-redux'
import {
  fetchLotteryLog1s,
  fetchLotteryLog3s,
  fetchLotteryLog5s,
  fetchLotteryLog101s,
  fetchLotteryLog115s,
  fetchLotteryLog25s,
  fetchLotteryLog05s,
  fetchNotLotteryLogs
} from 'slices/hash'
import { getBlockLotteryTrendData } from 'utils'
import { LOTTERY_LIST } from 'enum'

const actionMap = {
  yfcwsds: fetchLotteryLog1s,
  sfcwsds: fetchLotteryLog3s,
  wfcwsds: fetchLotteryLog5s,
  // 融合游戏
  lmhx: fetchLotteryLog101s, // 6s
  jmhx: fetchLotteryLog115s, // 9s
  swmhx: fetchLotteryLog25s, // 15s
  ssmhx: fetchLotteryLog05s // 30s
}

const useLotteryBlockData = ({ leave, pageState }) => {
  const dispatch = useDispatch()
  const [data, setData] = useState([])
  const [updateCount, setUpdateCount] = useState(1)
  const [newResult, setNewResult] = useState(false)
  const { type, blockField, game_id, game_name, trendField } = pageState
  const isLottery = useMemo(() => LOTTERY_LIST.includes(type), [type])
  const action = useMemo(() => actionMap[type], [type])

  const fetchLotteryBlockData = useCallback(() => {
    if (!action) return
    setNewResult(false)
    dispatch(action())
      .then(res => {
        setData(
          res.data.map(item => {
            return {
              ...item,
              ws_dx: item.ws_dx_trend,
              ws_ds: item.ws_ds_trend
            }
          })
        )
      })
      .catch(console.warn)
      .finally(() => {
        setNewResult(false)
      })
  }, [dispatch, action])

  const fetchNotLotteryBlockData = useCallback(() => {
    if (!game_id) return
    setNewResult(false)
    dispatch(fetchNotLotteryLogs({ game_id }))
      .then(res => {
        setData(res.data)
      })
      .catch(console.warn)
      .finally(() => {
        setNewResult(false)
      })
  }, [dispatch, game_id])

  const upDateBlockData = useCallback(
    o => {
      // 对于彩票类游戏，使用 ws_ds 字段（因为在 useRealData 中 blockField 已被展开）
      // 对于非彩票游戏，使用配置的 blockField
      const _blockField = isLottery ? 'ws_ds' : blockField
      setNewResult(false)
      setData(old => [
        {
          ...o,
          [trendField]: o[_blockField],
          trend: o[_blockField]
        },
        ...old.slice(0, old.length - 1)
      ])
      setUpdateCount && setUpdateCount(r => r + 1)
      setNewResult(true)
    },
    [blockField, trendField, isLottery]
  )
  const initFetch = useMemo(
    () => (isLottery ? fetchLotteryBlockData : fetchNotLotteryBlockData),
    [fetchLotteryBlockData, fetchNotLotteryBlockData, isLottery]
  )
  useEffect(() => {
    initFetch()
  }, [initFetch, leave])
  const [trendData, total] = useMemo(() => {
    const totals = {} // 初始化 total

    if (Array.isArray(trendField)) {
      const result = {}

      trendField.forEach(field => {
        const [dataArr, fieldTotal] = getBlockLotteryTrendData(
          data,
          game_name,
          field
        )
        result[field] = dataArr

        // 合并 total
        Object.keys(fieldTotal).forEach(key => {
          totals[key] = (totals[key] || 0) + fieldTotal[key]
        })
      })

      return [result, totals]
    }

    // 单字段
    return getBlockLotteryTrendData(data, game_name, trendField)
  }, [data, game_name, trendField])

  return {
    data,
    trendData,
    total,
    setData,
    upDateBlockData,
    updateCount,
    setUpdateCount,
    newResult,
    setNewResult
  }
}

export default useLotteryBlockData
