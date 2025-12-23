import React, { useEffect } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetInput from '../../../../components/BetInput'
import BetPosition from '../../../../components/BetPosition'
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
          '从万位、千位、百位、十位、个位中任意勾选三个位置，手动输入一个三位数号码组成一注，所选三个位置上的开奖号码与输入号码完全相同，且顺序一致，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：勾选位置万位、千位、个位，输入号码152； 开奖号码：15**2，即中任三直选。'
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
    isSumValue: true,
    optionalDefaultValue: ['万', '千', '百'],
    optionalDefaultTeamNum: 3
  })
  const { optionalTotalNum, betList, setBetTotal } = privateState
  const total = betList.reduce((p, c) => p + c.length, 0) * optionalTotalNum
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
        <BetInput
          privateState={privateState}
          publicState={publicState}
          sectionIndex={0}
          singleBetLength={3}
          isRepeatNumber={true}
          isOrder={false}
          Header={
            <BetPosition
              privateState={privateState}
              publicState={publicState}
            />
          }
        />
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
