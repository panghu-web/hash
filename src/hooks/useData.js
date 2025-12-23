/*
 * right (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const useData = ({ action, ...params }, initialState = {}) => {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState(initialState)
  const [error, setError] = useState(null)
  const dispatch = useDispatch()
  const t = JSON.stringify(params)
  useEffect(() => {
    setLoading(true)
    setError(null)
    const ac = action(params)
    dispatch(ac)
      .then(data => {
        setData(data)
      })
      .catch(setError)
      .finally(() => {
        setLoading(false)
      })
    if (ac.controller) return () => ac.controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [action, t])
  return [data, loading, error]
}

/**
 * 可变状态的数据请求钩子
 * @param action
 * @param params
 * @param selector
 * @returns {*[]}
 */
export const useDataRedux = ({ action, ...params }, selector) => {
  const { data, meta, count, loading, error } = useSelector(selector)
  const dispatch = useDispatch()
  const t = JSON.stringify(params)
  useEffect(() => {
    const ac = action(params)
    dispatch(ac).catch(console.warn)
    if (ac.controller) return () => ac.controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [action, t])
  return [{ data, meta, count }, loading, error, dispatch]
}

export default useData
