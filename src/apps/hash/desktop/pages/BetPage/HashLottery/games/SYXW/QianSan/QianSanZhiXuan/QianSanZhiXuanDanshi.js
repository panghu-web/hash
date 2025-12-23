import React, { useEffect } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import ElevenInput from '../../../../components/ElevenInput'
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
          '手动输入3个号码组成一注，所输入的号码与当期顺序摇出的5个号码中的前3个号码相同，且顺序一致，即为中奖。 '
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc: '投注方案：手动输入01 02 03，开奖号码为是01 02 03 * *，即为中奖。'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '直选单式',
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
      <Combination
        introduceOptions={introduceOptions}
        privateState={privateState}
        {...props}
      >
        <ElevenInput
          privateState={privateState}
          publicState={publicState}
          sectionIndex={0}
          singleBetLength={3}
          isOrder={false}
        />
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
