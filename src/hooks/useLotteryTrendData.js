import { useCallback, useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchWebBetsTrend, fetchBetsTrend } from 'slices/hash'
import { getLotteryTrendData } from 'utils'

const useLotteryTrendData = ({
  address,
  pageState,
  updateCount,
  leave,
  setNewResult
}) => {
  const { game_name, modelType = 'transfer' } = pageState
  const [dataList, setDataList] = useState([])
  const dispatch = useDispatch()
  const { token } = useSelector(state => state.user)
  const actions = modelType === 'transfer' ? fetchBetsTrend : fetchWebBetsTrend
  const [dataUpdateCount, setDataUpdateCount] = useState(0)
  const f = useCallback(
    updateCount => {
      setNewResult(false)
      if (address || token) {
        dispatch(
          actions({
            filters: {
              game_name,
              status_in: [2, 3, 4],
              ...(address ? { address } : {})
            }
          })
        )
          .then(res => {
            setDataList(res.data)
            setDataUpdateCount(r => r + 1)
          })
          .catch(console.warn)
          .finally(() => {
            setNewResult(updateCount ? true : false)
          })
      } else {
        setDataList([])
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dispatch, address, token, game_name, actions]
  )
  useEffect(() => {
    if (updateCount > 1) {
      f(updateCount)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updateCount])
  useEffect(() => {
    f()
  }, [f, leave])
  const [data, total] = useMemo(
    () => getLotteryTrendData(dataList, game_name),
    [dataList, game_name]
  )
  const [visible, setVisible] = useState(false)
  const [detail, setDetail] = useState({})
  return {
    dataUpdateCount,
    visible,
    setVisible,
    detail,
    setDetail,
    data,
    total
  }
}

export default useLotteryTrendData
