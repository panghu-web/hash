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
          '投注方案：1；开奖号码中间三位：至少出现1个1，即中中三一码不定位。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：1；开奖号码中间三位：至少出现1个1，即中中三一码不定位。'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '不定位',
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  }
]
export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true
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
