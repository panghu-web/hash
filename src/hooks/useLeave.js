import { useCallback, useEffect, useState } from 'react'
const useLeave = () => {
  const [leave, setLeave] = useState(1)
  const listener = useCallback(() => {
    if (document.visibilityState === 'visible') {
      //状态判断：显示（切换到当前页面）
      // 切换到页面执行事件
      setLeave(r => r + 1)
    } else if (document.visibilityState === 'hidden') {
      //状态判断：隐藏（离开当前页面）
      // 离开页面执行事件
    }
  }, [])
  useEffect(() => {
    window.addEventListener('visibilitychange', listener)
    return () => {
      window.removeEventListener('visibilitychange', listener)
    }
  })
  return {
    leave,
    setLeave
  }
}
export default useLeave
