import React, { useEffect } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetInput from '../../../../components/BetInput'
import BetPanel from '../../../../components/BetPanel'
import GameIntroduceModal from '../../../../components/GameIntroduceModal'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'

const introduceOptions = [
  {
    title: '玩法',
    describes: [
      {
        desc:
          '手动输入一个3位数号码组成一注（不含豹子号），开奖号码的千位、百位、十位符合中三组三或中三组六均为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：分别投注（0，0，1）以及（1，2，3），开奖号码中三位包括：（1）开奖中三位为001，顺序不限，即中中三组三，（2）开奖中三位为123，顺序不限，即中中三组六。'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '混合组选',
    list: []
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
  const total = betList.reduce((p, c) => p + c.length, 0)
  useEffect(() => {
    setBetTotal(total)
  }, [total, setBetTotal])
  return (
    <GameLayout>
      <BetInput
        privateState={privateState}
        publicState={publicState}
        sectionIndex={0}
        singleBetLength={3}
        isRepeatNumber={false}
        isOrder={true}
      />
      <BetPanel {...props} privateState={privateState} />
      <GameIntroduceModal
        {...props}
        privateState={privateState}
        introduceOptions={introduceOptions}
      />
    </GameLayout>
  )
}
