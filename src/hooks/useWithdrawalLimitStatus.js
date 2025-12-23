import { useState, useEffect, useRef, useCallback } from 'react'
import { useSelector } from 'react-redux'

const WAIT_DURATION = 24 * 60 * 60 // 24小时（秒）

export const useWithdrawalLimitStatus = () => {
  const change_account_time =
    (((useSelector(state => state.user) || {}).extra || {}).security || {})
      .change_account_time || 0

  const [countDown, setCountDown] = useState(0)
  const [isWithinLimit, setIsWithinLimit] = useState(false)
  const intervalRef = useRef(null)

  // 用 useCallback 避免重复创建函数，方便依赖管理
  const update = useCallback(() => {
    const now = Math.floor(Date.now() / 1000)
    const target = change_account_time + WAIT_DURATION
    const remain = Math.max(target - now, 0)
    setCountDown(remain)
    setIsWithinLimit(remain > 0)
  }, [change_account_time])

  const startCountDown = useCallback(() => {
    if (!change_account_time || intervalRef.current) return

    update()
    intervalRef.current = setInterval(update, 1000)
  }, [change_account_time, update])

  const stopCountDown = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  // 组件卸载时清理定时器
  useEffect(() => {
    return () => {
      stopCountDown()
    }
  }, [stopCountDown])

  // 当 change_account_time 改变时，立刻调用一次 update，刷新状态
  useEffect(() => {
    update()
  }, [update])

  return { countDown, isWithinLimit, startCountDown, stopCountDown }
}
