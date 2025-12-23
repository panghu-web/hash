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
          '从前五位任意1个位置或多个位置上选择1个号码，所选号码与相同位置上的开奖号码一致，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      { desc: '投注方案：万位上选择01，开奖号码为01 * * * *，即为中奖。' }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '第一位',
    numCode: 0,
    list: Array.from(Array(11)).map((_, i) => String(i + 1).padStart(2, '0'))
  },
  {
    title: '第二位',
    numCode: 1,
    list: Array.from(Array(11)).map((_, i) => String(i + 1).padStart(2, '0'))
  },
  {
    title: '第三位',
    numCode: 2,
    list: Array.from(Array(11)).map((_, i) => String(i + 1).padStart(2, '0'))
  },
  {
    title: '第四位',
    numCode: 3,
    list: Array.from(Array(11)).map((_, i) => String(i + 1).padStart(2, '0'))
  },
  {
    title: '第五位',
    numCode: 4,
    list: Array.from(Array(11)).map((_, i) => String(i + 1).padStart(2, '0'))
  }
]
export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: false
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
              span={11}
            />
          )
        })}
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
