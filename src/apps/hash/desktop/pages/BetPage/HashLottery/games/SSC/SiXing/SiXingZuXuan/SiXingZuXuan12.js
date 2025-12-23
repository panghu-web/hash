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
        desc:
          '选择1个二重号码和2个单号号码组成一注，所选号码与开奖号码的千位、百位、十位、个位相同，且所选二重号码在开奖号码千位、百位、十位、个位中出现了2次，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：二重号：8，单号：03，开奖号码10388（顺序不限），即可中四星组选12。'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '二重号',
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
  //不重复的数量 * 第二组的数量 * (第二组的数量-1)/2 + 重复的数量 * (第二组的数量-1) * (第二组的数量-2)/2
  const total =
    (differentInArr1Count * arr2.length * (arr2.length - 1)) / 2 +
    (sameCount * (arr2.length - 1) * (arr2.length - 2)) / 2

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
