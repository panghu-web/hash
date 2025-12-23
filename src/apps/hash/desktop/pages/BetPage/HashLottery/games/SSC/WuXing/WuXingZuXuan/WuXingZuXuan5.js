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
          '选择1个四重号码和1个单号号码组成一注，所选的单号存在于开奖号码中，且所选四重号码在开奖号码中出现了4次，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：四重号：8；单号：1，开奖号码：18888（顺序不限），即可中五星组选5。'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '四重号',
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

  const total =
    sameCount * (arr2.length - 1) + differentInArr1Count * arr2.length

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
