import { useEffect } from 'react'

/**
 * 预加载模块 Hook
 * @param {Array<() => Promise<any>>} modules - 需要预加载的模块 import 函数
 * @param {number} delay - fallback 时的延迟 (毫秒)，默认 2000
 */
export default function usePrefetchModules(modules, delay = 3000) {
  useEffect(() => {
    if (!modules || modules.length === 0) return
    const prefetch = () => {
      modules.forEach(fn => fn())
    }
    if ('requestIdleCallback' in window) {
      // ✅ 优先用浏览器空闲时间执行
      window.requestIdleCallback(prefetch)
    } else {
      // ⏱ 兼容不支持的浏览器
      setTimeout(prefetch, delay)
    }
  }, [modules, delay])
}
