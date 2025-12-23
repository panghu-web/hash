import React, { useEffect } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetNumbers from '../../../../components/BetNumbers'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { sumValueCombination } from 'utils'

const introduceOptions = [
  {
    title: '玩法',
    describes: [
      {
        desc:
          '所选数值等于开奖号码的千位、百位、十位三个数字相加之和，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：千百十和值1；开奖号为010（千百十），001（千百十），100（千百十），即中中三直选和值'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '直选和值',
    list: Array.from(Array(28)).map((s, i) => `${i}`)
  }
]

export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true
  })
  const { betList, setBetTotal } = privateState
  const total = betList.reduce(
    (pre, cur) =>
      pre + cur.reduce((p, c) => Number(p) + sumValueCombination(Number(c)), 0),
    0
  )
  useEffect(() => {
    setBetTotal(total)
  }, [total, setBetTotal])
  //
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
