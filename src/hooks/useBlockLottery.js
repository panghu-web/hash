import { useState, useMemo, useCallback } from 'react'
import { LOTTERY_CATE_MAP } from 'enum'
import { useSelector } from 'react-redux'
import { setLocalCache, getLocalCache } from 'utils'
import { Toast } from 'antd-mobile'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'

export default () => {
  const location = useLocation()
  const { lottery_cate_tab = 'HotLottery' } = parse(location.search)
  const blockLotteryTab = lottery_cate_tab
  const setblockLotteryTab = useCallback(tab => {
    navigate(`/?cate_tab=BlockLottery&lottery_cate_tab=${tab}`)
  }, [])
  const [visible, setVisible] = useState(false)
  const [collectLotteryList, setCollectLotteryList] = useState(
    getLocalCache('COLLECT_LOTTERY') || []
  )
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const allGroupData = useMemo(
    () =>
      Object.values(LOTTERY_CATE_MAP)
        .map(s => ({
          ...s,
          list: Object.values(lotteryGamesMap)?.filter(
            _ => _.group_cate === s.value
          )
        }))
        ?.filter(s => s.list?.length > 0),
    [lotteryGamesMap]
  )
  const commonlyUsedGroupData = useMemo(() => {
    return Object.values(LOTTERY_CATE_MAP)
      .map(s => ({
        ...s,
        list: Object.values(lotteryGamesMap)?.filter(
          _ =>
            _.group_cate === s.value &&
            collectLotteryList?.includes(_.game_name)
        )
      }))
      ?.filter(s => s.list?.length > 0)
  }, [lotteryGamesMap, collectLotteryList])

  const handleToggleCollect = useCallback(
    item => {
      if (collectLotteryList.includes(item?.game_name)) {
        const arr = collectLotteryList.filter(s => s !== item?.game_name)
        setCollectLotteryList(arr)
        setLocalCache('COLLECT_LOTTERY', arr)
        return
      }

      if (collectLotteryList?.length >= 20) {
        Toast.fail('最多添加20条', 2)
        return
      }

      const arr = [item?.game_name, ...collectLotteryList]
      setCollectLotteryList(arr)
      setLocalCache('COLLECT_LOTTERY', arr)
    },
    [collectLotteryList]
  )

  const resetCollectLottery = useCallback(() => {
    setCollectLotteryList([])
    setLocalCache('COLLECT_LOTTERY', [])
  }, [])

  return {
    blockLotteryTab,
    setblockLotteryTab,
    visible,
    setVisible,
    allGroupData,
    commonlyUsedGroupData,
    collectLotteryList,
    handleToggleCollect,
    resetCollectLottery
  }
}
