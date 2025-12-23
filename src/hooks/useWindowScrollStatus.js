import { useState } from 'react'
import { useEventListener, useDebounceFn } from 'ahooks'

const useWindowScrollStatus = () => {
  const [scrolling, setScrolling] = useState(false)

  const { run: onScrollEnd } = useDebounceFn(
    () => {
      setScrolling(false)
    },
    { wait: 400 }
  )

  useEventListener(
    'scroll',
    () => {
      setScrolling(true)
      onScrollEnd()
    },
    { target: () => window }
  )

  return scrolling
}

export default useWindowScrollStatus
