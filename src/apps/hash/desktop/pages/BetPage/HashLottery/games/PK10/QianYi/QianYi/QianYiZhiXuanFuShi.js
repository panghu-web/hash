import React, { useEffect, useMemo } from 'react'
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
          '选一个或多个号码，选号包含开奖号码第一位即中奖（如选8 开奖号：08*********）'
      }
    ]
  },
  {
    title: '中奖',
    describes: [{ desc: '选择05，开奖号码为05 * * * * * * * * *，即为中奖。' }]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '冠军',
    numCode: 0,
    list: Array.from(Array(10)).map((_, i) => String(i + 1).padStart(2, '0'))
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
