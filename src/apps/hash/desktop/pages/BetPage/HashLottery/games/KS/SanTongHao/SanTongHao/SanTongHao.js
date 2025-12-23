import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetGroupDices from '../../../../components/BetGroupDices'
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
          '三同号是指从所有相同的三个号码（111，222、…、666）中任意选择一组号码进行投注'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      { desc: '投注方案：投注号码为111，当期开奖结果为111，视为中奖。' }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '选号区',
    list: ['1', '2', '3', '4', '5', '6'],
    group: ['111', '222', '333', '444', '555', '666']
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
  const betToTal = useMemo(
    () => betList.reduce((pre, cur) => pre + cur.length, 0),
    [betList]
  )
  useEffect(() => {
    setBetTotal(betToTal)
  }, [betToTal, setBetTotal])

  return (
    <GameLayout>
      <Combination
        introduceOptions={introduceOptions}
        privateState={privateState}
        {...props}
      >
        {betOptions.map((item, index) => {
          return (
            <BetGroupDices
              key={index}
              item={item}
              privateState={privateState}
              publicState={publicState}
              sectionIndex={index}
              span={6}
              isNewLine={true}
            />
          )
        })}
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
