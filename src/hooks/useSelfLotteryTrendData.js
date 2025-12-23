import { useCallback, useEffect, useState, useContext } from 'react'
import { useDispatch } from 'react-redux'
import { fetchWebBetsTrend } from 'slices/hash'
import WsContext from 'helpers/WsContext'
import { getBlockLotteryTrendData, formatTrendValueMap } from 'utils'

const useSelfLotteryTrendData = ({
  setNewResult,
  publicState,
  ruleTypeName = '龙虎',
  formatTrendField = 'trend',
  trendValueField = 'trendValueField'
}) => {
  const { leave } = useContext(WsContext)
  const { updateCount } = publicState
  const { full_name } = publicState.game || {}
  const { game_name } = publicState.data || {}
  const dispatch = useDispatch()
  const [dataList, setDataList] = useState([])
  const f = useCallback(
    o => {
      if (!full_name) return
      if (!game_name) return
      dispatch(
        fetchWebBetsTrend({
          page: 1,
          limit: 100,
          filters: {
            game_name,
            rule_full_name: full_name,
            status_in: [2, 3, 4]
          }
        })
      )
        .then(res => {
          if (
            o.length &&
            res?.data?.length &&
            o?.[0]?.block_num !== res?.data?.[0]?.block_num
          ) {
            setNewResult(true)
          }
          setDataList(res.data)
        })
        .catch(console.warn)
        .finally(() => {})
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dispatch, game_name, full_name, setNewResult]
  )

  useEffect(() => {
    setNewResult(false)
    f(dataList)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f, updateCount, leave, setNewResult])

  const formatTrendValue = formatTrendValueMap[ruleTypeName]
  const [data, total] = getBlockLotteryTrendData(
    formatTrendValue(
      dataList,
      publicState.game,
      trendValueField,
      publicState.data
    ),
    ruleTypeName,
    formatTrendField
  )

  return {
    data,
    total
  }
}

export default useSelfLotteryTrendData
