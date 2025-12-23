import { useState, useCallback, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import useIsScrollBottom from './useIsScrollBottom'
import usePrevious from './usePrevious'
import { Toast } from 'antd-mobile'

export function useScrollList({ fetchAction, filters }) {
  const dispatch = useDispatch()
  const { isBottom, prevIsBottom } = useIsScrollBottom()
  const [isFetching, setIsFetching] = useState(false)
  const [isNoMoreData, setIsNoMoreData] = useState(false)

  const [current, setCurrent] = useState(0)
  const [list, setList] = useState([])
  const prevCurrent = usePrevious(current)

  const fetchData = useCallback(
    (type = 'load') => {
      const params = {
        page: current,
        limit: 20,
        filters: filters || {}
      }
      setIsFetching(true)
      dispatch(fetchAction(params))
        .then(res => {
          type === 'refresh'
            ? setList(res.data || [])
            : setList(list.concat(res.data || []))
          if (res.page !== undefined && res.per_page !== undefined) {
            setIsNoMoreData(res.page * res.per_page >= res.count)
          } else {
            setIsNoMoreData(true)
          }
        })
        .catch((...args) => {
          console.warn(args)
          setIsFetching(false)
          Toast.fail(args?.message || args.toString(), 1.6)
        })
        .finally(() => {
          setIsFetching(false)
        })
    },
    [dispatch, current, list, fetchAction, filters]
  )

  const resetListRelated = useCallback(() => {
    setCurrent(0)
    setIsFetching(false)
    setIsNoMoreData(false)
    setList([])
  }, [])

  useEffect(() => {
    if (current === 0) {
      setCurrent(1)
    }
  }, [current])

  useEffect(() => {
    if (prevCurrent !== current && current && !isFetching && !isNoMoreData) {
      fetchData()
    }
  }, [prevCurrent, current, isFetching, isNoMoreData, fetchData])

  useEffect(() => {
    if (prevIsBottom !== isBottom && isBottom && !isFetching) {
      setCurrent(current + 1)
    }
  }, [prevIsBottom, isBottom, current, isFetching])

  return {
    isFetching,
    isNoMoreData,
    list,
    current,
    resetListRelated,
    fetchData
  }
}

export default useScrollList
