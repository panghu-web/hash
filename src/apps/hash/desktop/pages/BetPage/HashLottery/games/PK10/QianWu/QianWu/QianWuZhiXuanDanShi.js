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
          '至少输入1-10五个号码投注，号码和位置都对应开奖号即中奖（如输入0806070102 开奖号码：08 06 07 01 02*****）'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '第一名选择01，第二名选择02，第三名选择03，第四名选择04，第五名选择05,开奖号码 01 02 03 04 05 * * * * * * *，即为中奖。'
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
          singleBetLength={5}
          numRule={/^(0[1-9]|10)$/}
          isOrder={false}
        />
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
