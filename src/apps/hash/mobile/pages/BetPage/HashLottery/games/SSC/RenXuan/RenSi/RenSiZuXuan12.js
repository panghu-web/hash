import React, { useEffect } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetNumbers from '../../../../components/BetNumbers'
import BetPosition from '../../../../components/BetPosition'
import BetPanel from '../../../../components/BetPanel'
import GameIntroduceModal from '../../../../components/GameIntroduceModal'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { calculateSameAndDifferentCount } from 'utils'

const introduceOptions = [
  {
    title: '玩法',
    describes: [
      {
        desc:
          '从万位、千位、百位、十位、个位中任意勾选四个位置，然后选择1个二重号码和2个单号号码组成一注，所选4个位置的开奖号码中包含与所选号码，且所选二重号码在所选4个位置的开奖号码中出现了2次，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：勾选位置万位、千位、十位、个位，选择二重号：8，单号：0、6； 开奖号码：88*06 或 08*68，均中任四组选12。'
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
    isSumValue: false,
    optionalDefaultValue: ['万', '千', '百', '十'],
    optionalDefaultTeamNum: 4
  })
  const { optionalTotalNum, setBetTotal, betList } = privateState
  const [arr1, arr2] = betList
  const { sameCount, differentInArr1Count } = calculateSameAndDifferentCount(
    arr1,
    arr2
  )
  // 先计算出第一组对第二组重复的数量和不重复的数量
  //不重复的数量 * 第二组的数量 * (第二组的数量-1)/2 + 重复的数量 * (第二组的数量-1) * (第二组的数量-2)/2
  const total =
    ((differentInArr1Count * arr2.length * (arr2.length - 1)) / 2 +
      (sameCount * (arr2.length - 1) * (arr2.length - 2)) / 2) *
    optionalTotalNum

  useEffect(() => {
    setBetTotal(total)
  }, [total, setBetTotal])

  return (
    <GameLayout>
      <BetPosition privateState={privateState} publicState={publicState} />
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
      <GameIntroduceModal
        {...props}
        privateState={privateState}
        introduceOptions={introduceOptions}
      />
    </GameLayout>
  )
}
