import { useContext, useMemo } from 'react'
import WsContext from 'helpers/WsContext'
import { getNumCodeList } from 'utils'
import { Decimal } from 'decimal.js'

const useFormatBlockData = ({ publicState, defaultFameNumCode }) => {
  const { data, lotteryDrawData = {}, game, pageTab } = publicState
  const { blockSpace, trendField } = data
  const block = useMemo(() => {
    const _block = lotteryDrawData[0]
    if (_block) {
      _block.periods = _block.periods || `${Number(_block.block_num)}`
    }
    return _block
  }, [lotteryDrawData])
  const { timeDiff } = useContext(WsContext) //同步成服务端时间
  const lotteryBlockFnformation = useMemo(() => {
    let nextDate =
      timeDiff +
      (block?.next_period_time
        ? new Date(block?.next_period_time).getTime()
        : block?.extra?.next_period_time
        ? new Date(block?.extra?.next_period_time).getTime()
        : new Date(block?.created).getTime() + blockSpace * 3 * 1000)

    const isTimeout = nextDate - Date.now() < 0
    //上期开奖期号
    let preIndex = block?.periods
    let nextPeriods =
      block?.next_periods || preIndex
        ? new Decimal(preIndex)?.plus(1)?.toString()
        : '下'
    if (isTimeout) {
      preIndex = preIndex ? new Decimal(preIndex)?.plus(1)?.toString() : '下'
      nextPeriods = nextPeriods
        ? new Decimal(nextPeriods)?.plus(1)?.toString()
        : '下'
      // if (!block?.next_period_time && !block?.extra?.next_period_time) {
      nextDate += blockSpace * 3 * 1000
      // }
    }
    const nextIndex = nextPeriods?.slice(-4)
    return {
      nextDate,
      nextPeriods,
      preIndex,
      isTimeout,
      nextIndex
    }
  }, [blockSpace, block, timeDiff])
  
  return {
    ...lotteryBlockFnformation,
    showBlock: Boolean(block),
    blockSpace,
    preNumCodes: getNumCodeList({
      trendField,
      ...(['bet', 'lottery_draw'].includes(pageTab) ? { game } : {}),
      block,
      ...(defaultFameNumCode ? { defaultFameNumCode } : {})
    })
  }
}

export default useFormatBlockData
