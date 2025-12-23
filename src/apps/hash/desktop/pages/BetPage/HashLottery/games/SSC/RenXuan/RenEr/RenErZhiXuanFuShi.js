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
          '从万位、千位、百位、十位、个位中任意选择两个位，在这两个位上至少各选1个号码组成一注，所选2个位置上的开奖号码与所选号码完全相同，且顺序一致，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      { desc: '投注方案：万位1，十位2； 开奖号码：1**2*，即中任二直选。' }
    ]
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
  },
  {
    title: '十',
    numCode: 3,
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  },
  {
    title: '个',
    numCode: 4,
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  }
]
const sumOfProducts = numbers => {
  let sum = 0
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      sum += numbers[i] * numbers[j]
    }
  }
  return sum
}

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
    : sumOfProducts(betList.map(s => s.length))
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
