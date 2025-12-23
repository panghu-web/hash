import React, { useEffect } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetNumbers from '../../../../components/BetNumbers'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { calculateSameAndDifferentCount } from 'utils'

const introduceOptions = [
  {
    title: '玩法',
    describes: [
      {
        desc: '请参考四星玩法，本玩法同时包含前四，后四。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [{ desc: '请参考四星玩法，本玩法同时包含前四，后四。' }]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '三重号',
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  },
  {
    title: '单号',
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  }
]

export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: false
  })
  const { setBetTotal, betList } = privateState
  const [arr1, arr2] = betList
  const { sameCount, differentInArr1Count } = calculateSameAndDifferentCount(
    arr1,
    arr2
  )
  // 先计算出第一组对第二组重复的数量和不重复的数量
  //重复的数字 * (第二组的数字数量-1) + 不重复的数字 * 第二组的数字数量
  const total =
    (sameCount * (arr2.length - 1) + differentInArr1Count * arr2.length) * 2

  useEffect(() => {
    setBetTotal(total)
  }, [total, setBetTotal])

  return (
    <GameLayout>
      <Combination
        introduceOptions={introduceOptions}
        privateState={privateState}
        {...props}
      >
        {betOptions.map((item, index) => {
          return (
            <BetNumbers
              key={index}
              item={item}
              privateState={privateState}
              publicState={publicState}
              sectionIndex={index}
            />
          )
        })}
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
