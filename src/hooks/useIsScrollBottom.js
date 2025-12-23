import { useState, useEffect } from 'react'
import usePrevious from './usePrevious'

export function useIsScrollBottom(threshold = 80) {
  const [isBottom, setIsBottom] = useState(false)
  const prevIsBottom = usePrevious(isBottom)

  useEffect(() => {
    let ticking = false

    const detectIsBottom = () => {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop
      const clientHeight = document.documentElement.clientHeight || window.innerHeight
      const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight

      const isAtBottom = scrollTop + clientHeight >= scrollHeight - threshold
      // if (isAtBottom) { alert('已滚动到底部')}
      setIsBottom(isAtBottom)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(detectIsBottom)
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [threshold])

  return { isBottom, prevIsBottom }
}

export default useIsScrollBottom
