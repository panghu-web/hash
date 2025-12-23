import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { hashCode } from '../utils'

const storage = sessionStorage

/**
 * 根据key获取缓存数据，如果获取的数据失效了，则删除缓存数据
 * @param key
 * @returns {*}
 */
const getData = key => {
  const v = storage.getItem(key)
  if (v) {
    const value = JSON.parse(v)
    if (Date.now() >= value.expires_at) {
      storage.removeItem(key)
      return null
    }
    return value.data
  }
  return null
}

/**
 * 缓存接口返回数据，以便下次使用
 * @param key
 * @param data
 * @param expires
 */
const saveData = (key, data, expires) => {
  storage.setItem(
    key,
    JSON.stringify({
      data,
      expires_at: Date.now() + expires
    })
  )
}

/**
 * 根据接口名和参数生成缓存key
 * @param f function
 * @param params object
 * @returns {string}
 */
const genKey = (f, params) => {
  const s = 'c:' + f.name + ':' + JSON.stringify(params || '')
  return f.name + ':' + hashCode(s)
}

/**
 * useData 缓存数据版本，优化不必要的接口数据请求,缓存上一次接口数据
 * 用法与 useData 一致
 * @param action
 * @param params
 * @param expires integer 过期时间
 * @param key string 指定缓存key，如果不指定，自动生成
 * @param initialState
 * @returns {*[]}
 */
const useCache = (
  { action, ...params },
  expires = 30000,
  key,
  initialState = {}
) => {
  const fk = key || genKey(action, params)

  const [loading, setLoading] = useState(true)
  const [data, setData] = useState(initialState)
  const [error, setError] = useState(null)
  const dispatch = useDispatch()
  const t = JSON.stringify(params)
  useEffect(() => {
    const v = getData(fk)
    if (v) {
      setLoading(false)
      setError(null)
      setData(v)
    } else {
      setLoading(true)
      setError(null)
      const ac = action(params)
      dispatch(ac)
        .then(data => {
          setData(data)
          saveData(fk, data, expires)
        })
        .catch(setError)
        .finally(() => {
          setLoading(false)
        })
      if (ac.controller) return () => ac.controller.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [action, t])
  return [data, loading, error]
}

export default useCache
