import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetDices from '../../../../components/BetDices'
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
          '从1-6中任意选择1个号码组成一注，只要开奖号码出现所选号码，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [{ desc: '投注方案：当期开奖号码中包含选号即为中奖。' }]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '选号区',
    list: Array.from(Array(6)).map((_, i) => `${i + 1}`)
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
            <BetDices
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
