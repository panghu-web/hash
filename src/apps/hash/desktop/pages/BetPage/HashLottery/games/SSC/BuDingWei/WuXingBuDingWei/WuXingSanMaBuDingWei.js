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
          '从0-9中选择3个号码，每注由3个不同的号码组成，开奖号码的万位、千位、百位、十位、个位中包含所选号码的3个号码，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：1,2,3；开奖号码五位中：至少出现1个1和2和3各1个，即中五星三码不定位。'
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

function factorial(num) {
  if (num <= 1) return 1
  return num * factorial(num - 1)
}
function combination(n, r) {
  return factorial(n) / (factorial(r) * factorial(n - r))
}
function calculateBetCount(totalNumbers, selectCount) {
  return parseInt(combination(totalNumbers, selectCount))
}

export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true
  })
  const { bet_content, setBetTotal } = privateState
  const len = bet_content?.replace(/,/g, '')?.length
  const total = calculateBetCount(len, 3)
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
