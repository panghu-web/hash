import React, { useEffect } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetNumbers from '../../../../components/BetNumbers'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { allCharsEqual } from 'utils'

const introduceOptions = [
  {
    title: '玩法',
    describes: [
      {
        desc:
          '在万位、千位、百位选择不同的数字，组成一组或多组3位数作为投注号码。投注号码的每一位数字和顺序都与开奖号码完全一致，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [{ desc: '投注方案：345，开奖结果为：34567，即中前三直选' }]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '万',
    numCode: 0,
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  },
  {
    title: '千',
    numCode: 1,
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  },
  {
    title: '百',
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
  const { betList, bet_content, setBetTotal } = privateState
  const total = allCharsEqual(bet_content.replace(/,/g, ''))
    ? 0
    : betList.reduce((p, c) => p * c.length, 1)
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
