import { useState, useCallback, useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'
import queryString from 'query-string'

const useCacheDataMap = () => {
  const KEY = 'CACHE_DATA_MAP'
  const [cacheDataMap, setCacheDataMap] = useState(
    JSON.parse(window.localStorage.getItem(KEY)) || {}
  )
  const renew = useCallback((key, value) => {
    setCacheDataMap(o => {
      const newObj = {
        ...o,
        [key]: value
      }
      window.localStorage.setItem(KEY, JSON.stringify(newObj))
      return newObj
    })
  }, [])
  return {
    cacheDataMap,
    renew
  }
}

export default ({
  isAutoFetch = true,
  cacheMapKey = '',
  action,
  initialFilters,
  isFiltersFileds = true,
  onError = () => {}
}) => {
  const { cacheDataMap, renew } = useCacheDataMap()
  const [loading, setLoading] = useState(false)
  const [list, setList] = useState([])
  const [total, setTotal] = useState(0)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState(initialFilters)
  const setFilterValue = (field, value) => {
    const extra = !['page'].includes(field) ? { page: 1 } : {}
    if (value === null) {
      setFilters(prevFilters => {
        const newFilters = { ...prevFilters }
        delete newFilters[field]
        return {
          ...newFilters,
          ...extra
        }
      })
    } else {
      setFilters(prevFilters => ({
        ...prevFilters,
        ...extra,
        [field]: value
      }))
    }
  }
  const setFilterValues = updates => {
    setFilters(prevFilters => {
      const newFilters = { ...prevFilters }
      for (const [field, value] of Object.entries(updates)) {
        if (value === null) {
          delete newFilters[field]
        } else {
          newFilters[field] = value
        }
      }
      return newFilters
    })
  }
  const resetFilters = (data = {}) => {
    setFilters({ ...initialFilters, ...data })
  }
  const dispatch = useDispatch()
  const dataKey = `${cacheMapKey}?${queryString.stringify(filters)}`
  const fetchData = useCallback(() => {
    setLoading(true)
    setError(null)
    const { page, limit, ...params } = filters
    let resParams = {}
    if (isFiltersFileds) {
      resParams = {
        page: page,
        limit: limit,
        filters: params
      }
    } else {
      resParams = {
        ...params,
        page: page,
        limit: limit
      }
    }
    dispatch(action(resParams))
      .then(res => {
        setTotal(res?.count || 0)
        setList(res?.data || [])
        cacheMapKey && res.data?.length > 0 && renew(dataKey, res.data)
      })
      .catch(error => {
        setError(error)
        onError(error)
        Toast.fail(error.toString())
      })
      .finally(() => {
        setLoading(false)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters])

  useEffect(() => {
    isAutoFetch && fetchData()
  }, [fetchData, isAutoFetch])

  const _list = useMemo(() => cacheDataMap[dataKey] || [], [
    dataKey,
    cacheDataMap
  ])

  const _loading = cacheMapKey ? false : loading
  return {
    loading: _loading,
    total,
    setTotal,
    list: cacheMapKey ? _list : list,
    setList,
    fetchData: _loading ? () => {} : fetchData,
    error,
    filters,
    setFilterValue,
    setFilterValues,
    resetFilters: _loading ? () => {} : resetFilters,
    setFilters
  }
}
