import { useState, useRef } from 'react'

export function useCountdown(initial = 60) {
  const [count, setCount] = useState(0)
  const timer = useRef(null)

  const start = () => {
    if (count > 0) return
    setCount(initial)
    timer.current = setInterval(() => {
      setCount(prev => {
        if (prev <= 1) {
          clearInterval(timer.current)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  // 清理定时器
  const stop = () => {
    clearInterval(timer.current)
    setCount(0)
  }

  return { count, start, stop }
}
