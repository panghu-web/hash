import React, { useEffect } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetSingleSpecial from '../../../../components/BetSingleSpecial'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'

const introduceOptions = [
  {
    title: '玩法',
    describes: [
      {
        desc: '选择大，开奖号码为66666，即为中奖。(0~22为小；23~45为大)'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc: '选择大，开奖号码为66666，即为中奖。(0~22为小；23~45为大)。'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '和值大小',
    list: ['大', '小']
  }
]

export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions
  })
  const { betList, setBetTotal } = privateState
  const total = betList.reduce((p, c) => p * c.length, 1)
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
            <BetSingleSpecial
              key={index}
              item={item}
              privateState={privateState}
              publicState={publicState}
              sectionIndex={index}
              span={4}
            />
          )
        })}
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
