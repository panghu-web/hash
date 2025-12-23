import { Toast } from 'antd-mobile'
import { timeList } from 'components/Filter'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchWebBets } from 'slices/hash'
import useSoundEffects from './useSoundEffects'
import { betLottery, cancelLottChase, fetchChaseLogs } from 'slices/lottery'
import { setShowModal } from 'slices/ui'

// 近期投注
export const useRecentlyBet = props => {
  const { isBetLotteryLoading, ruleMap, lotteryGamesMap } = useSelector(
    state => state.lottery
  )
  const { loading } = useSelector(state => state.hash)
  const { publicState = {} } = props
  const {
    data = {},
    updateCount,
    updateBetSlip,
    setUpdateBetSlip
  } = publicState
  const [list, setList] = useState([])
  const game_name_in = useMemo(
    () => [...Object.keys(lotteryGamesMap).map(k => k)],
    [lotteryGamesMap]
  )
  const dispatch = useDispatch()
  const fetchData = useCallback(async () => {
    try {
      const res = await dispatch(
        fetchWebBets({
          filters: {
            game_name_in,
            ...(data.game_name ? { game_name: data.game_name } : {}),
            bet_time_dr: timeList[0]?.value
          }
          // limit:20
        })
      )
      setList(res.data)
    } catch (error) {
      error && Toast.fail(error.message || '错误', 2)
    }
  }, [dispatch, data.game_name, game_name_in])
  const { playSound } = useSoundEffects()
  const debounceTimer = useRef(null)
  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current)
    debounceTimer.current = setTimeout(() => {
      fetchData()
    }, 1000)
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current)
    }
  }, [fetchData, updateCount, updateBetSlip])

  const handleSubmit = item => {
    // if (isBetLotteryLoading) return
    const _data = lotteryGamesMap?.[item?.game_name] || {}
    const _ruleMap = ruleMap[_data?.group_rule]
    dispatch(
      betLottery({
        bet_contents: [
          {
            amount_unit: item.bet_content.bet_content?.amount_unit,
            bet_amount: item.bet_content.bet_content?.bet_amount,
            bet_content: item.bet_content.bet_content?.bet_content,
            bets_nums: item.bet_content.bet_content?.bets_nums,
            multiple: item.bet_content.bet_content?.multiple,
            rule_id:
              _ruleMap[item?.bet_content?.bet_content?.rule_full_name]?.id,
            solo: item.bet_content.bet_content?.solo
          }
        ],
        game_id: _data?.game_id,
        currency: Number(item.currency),
        bet_multiple: [
          {
            bet_amount: item?.bet_amount,
            multiple: item?.bet_content?.bet_multiple?.multiple
          }
        ]
      })
    )
      .then(res => {
        playSound('bet')
        Toast.success('下注成功', 2)
        setUpdateBetSlip && setUpdateBetSlip(r => r + 1)
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
  }

  const handleCancel = item => {
    dispatch(
      setShowModal({
        type: 'CancelLotteryBetModal',
        extra: { maxWidth: '500px', item, fetchData }
      })
    )
  }
  return {
    list,
    loading,
    handleSubmit,
    handleCancel,
    lotteryGamesMap,
    isBetLotteryLoading,
    ruleMap,
    fetchData
  }
}

// 近期追号
export const useRecentlyChase = props => {
  const { loading, lotteryGamesMap } = useSelector(state => state.lottery)
  const { publicState = {} } = props
  const {
    data = {},
    updateCount,
    updateBetSlip,
    setUpdateBetSlip
  } = publicState
  const [list, setList] = useState([])
  const dispatch = useDispatch()
  // const game_name_in = useMemo(
  //   () => [...Object.keys(lotteryGamesMap).map(k => k)],
  //   [lotteryGamesMap]
  // )
  const fetchData = useCallback(async () => {
    try {
      const res = await dispatch(
        fetchChaseLogs({
          filters: {
            // game_name_in,
            ...(data.game_name ? { game_name: data.game_name } : {}),
            created_dr: timeList[0]?.value
          }
        })
      )
      setList(res.data)
    } catch (error) {
      error && Toast.fail(error.message || '错误', 2)
    }
  }, [dispatch, data.game_name /*, game_name_in*/])
  const debounceTimer = useRef(null)
  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current)
    debounceTimer.current = setTimeout(() => {
      fetchData()
    }, 1000)
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current)
    }
  }, [fetchData, updateCount, updateBetSlip])

  const handleCancel = item => {
    dispatch(
      setShowModal({
        type: 'Message',
        extra: {
          maxWidth: '500px',
          message: `您是撤销追号订单？`,
          onConfirm: () => {
            dispatch(cancelLottChase(item.order_no))
              .then(res => {
                Toast.success('操作成功', 1)
                setUpdateBetSlip && setUpdateBetSlip(r => r + 1)
              })
              .catch(error => {
                error && Toast.fail(error.message, 2)
              })
          },
          onCancel: () => {}
        }
      })
    )
  }
  return {
    list,
    loading,
    handleCancel,
    lotteryGamesMap,
    fetchData
  }
}
