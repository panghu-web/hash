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
          '从万位、千位、百位、十位、个位中任意选择四个位置，在这四个位上至少各选1个号码组成一注，所选4个位置上的开奖号码与所选号码完全相同，且顺序一致，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：万位1、千位5、百位0、十位2； 开奖号码：1502*，即中任四直选。'
      }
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

function calculateResults(params) {
  let count = 0
  const positions = [0, 1, 2, 3, 4] // 五个位置

  // Helper function to generate combinations of positions
  function generateCombinations(arr, len) {
    if (len === 1) return arr.map(e => [e])
    return arr.flatMap((v, i) =>
      generateCombinations(arr.slice(i + 1), len - 1).map(w => [v, ...w])
    )
  }

  // Generate all combinations of four positions out of the five (任选四)
  const combinations = generateCombinations(positions, 4)

  // For each combination of positions, calculate the possible results
  combinations.forEach(combination => {
    let combinationCount = 1
    combination.forEach(pos => {
      combinationCount *= params[pos].length // Multiply the counts of selected positions
    })
    count += combinationCount // Accumulate the total count
  })

  return count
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
    : calculateResults(betList)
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
