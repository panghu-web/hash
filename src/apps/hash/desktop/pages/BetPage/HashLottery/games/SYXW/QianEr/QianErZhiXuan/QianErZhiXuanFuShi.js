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
          '从01-11共11个号码中选择2个不重复的号码组成一注，所选号码与当期顺序摇出的5个号码中的前2个号码相同，且顺序一致，即中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      { desc: '投注方案：选择01 02，开奖号码 01 02 * * *，即为中奖。' }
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
  }
]
function calc11x5Bet(p) {
  const [first, second] = p
  if (first.length === 0 || second.length === 0) {
    return 0
  }
  let totalBets = 0
  first.forEach(num1 => {
    const secondFiltered = second.filter(num2 => num2 !== num1)
    totalBets += secondFiltered.length
  })

  return totalBets
}

export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: false
  })
  const { betList, setBetTotal } = privateState
  const total = calc11x5Bet(betList)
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
              span={11}
            />
          )
        })}
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
