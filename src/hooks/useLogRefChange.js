/*
 * Copyright (c) 2025.
 * Author: ph
 * Team: front engineer
 * License: private
 *
 */

import { useRef, useEffect } from 'react'

// 工具函数：追踪引用变化 修复因变化导致组件重新渲染
function useLogRefChange(value, name = 'value') {
  const prevRef = useRef(value)
  useEffect(() => {
    if (prevRef.current !== value) {
      console.log(`${name} 引用发生变化`, prevRef.current, '->', value)
      prevRef.current = value
    } else {
      console.log(`${name} 引用未变`)
    }
  }, [value, name])
}

export default useLogRefChange
