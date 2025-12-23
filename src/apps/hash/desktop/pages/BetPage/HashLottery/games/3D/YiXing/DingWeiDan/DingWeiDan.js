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
          '从百位、十位、个位任意位置上选择1个以上号码，所选号码与相同位置上的开奖号码一致，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [{ desc: '投注方案：百位 1；开奖号码百位：1，即中定位胆百位。' }]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '百',
    numCode: 0,
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  },
  {
    title: '十',
    numCode: 1,
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  },
  {
    title: '个',
    numCode: 2,
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  }
]
export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: false
  })
  const { bet_content, setBetTotal } = privateState
  useEffect(() => {
    const number = bet_content.replace(/,/g, '')
    setBetTotal(number.length)
  }, [bet_content, setBetTotal])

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
            />
          )
        })}
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
