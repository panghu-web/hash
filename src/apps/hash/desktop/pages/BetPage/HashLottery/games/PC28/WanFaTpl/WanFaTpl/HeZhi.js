import React, { useEffect } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetNumbers from '../../../../components/BetNumbers'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'

const introduceOptions = [
  {
    title: '玩法',
    describes: [
      {
        desc:
          '从0~27中任选1个或多个号码，所选数值等于开奖号码相加之和，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc: '投注号码为8,开奖号码的和值为8即为中奖。'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '和值',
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
  const total = betList.reduce((pre, cur) => pre + cur.length, 0)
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
              span={10}
            />
          )
        })}
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
