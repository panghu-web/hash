import { useState, useEffect, useCallback } from 'react'

/**
 * @param {string} key - 存储 key
 * @param {any} defaultValue - 默认值（可以是函数返回值）
 * @param {"local"|"session"} storageType - 存储类型，默认 localStorage
 */
export default function useStorage(key, defaultValue, storageType = 'local') {
  const storage = storageType === 'session' ? sessionStorage : localStorage

  // 初始化 state
  const [value, setValue] = useState(() => {
    try {
      const stored = storage.getItem(key)
      if (stored !== null) return JSON.parse(stored)
      // 支持函数默认值
      return typeof defaultValue === 'function' ? defaultValue() : defaultValue
    } catch (err) {
      console.error('useStorage getItem error:', err)
      return typeof defaultValue === 'function' ? defaultValue() : defaultValue
    }
  })

  // 写入 storage
  const setStoredValue = useCallback(
    newValue => {
      try {
        const valueToStore =
          typeof newValue === 'function' ? newValue(value) : newValue
        setValue(valueToStore)
        storage.setItem(key, JSON.stringify(valueToStore))
      } catch (err) {
        console.error('useStorage setItem error:', err)
      }
    },
    [key, storage, value]
  )

  // 监听 storage event，同步多个 tab
  useEffect(() => {
    const handleStorage = event => {
      if (event.key === key && event.storageArea === storage) {
        try {
          const newValue = event.newValue ? JSON.parse(event.newValue) : null
          setValue(newValue)
        } catch (err) {
          console.error('useStorage storage event error:', err)
        }
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [key, storage])

  return [value, setStoredValue]
}
