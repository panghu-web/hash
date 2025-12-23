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
          '二不同号投注是指对三个号码中两个指定的不同号码和一个任意号码进行投注'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      { desc: '投注方案：投注号码为1，2，当期开奖结果包含1，2，视为中奖。' }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '选号区',
    list: Array.from(Array(6)).map((_, i) => `${i + 1}`)
  }
]

function calculateTwoDifferentBetCount(selectedStr) {
  const selectedNumbers = selectedStr.split(',').map(Number)
  const n = selectedNumbers.length

  if (n < 2) return 0

  return (n * (n - 1)) / 2
}

export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true
  })
  const { bet_content, setBetTotal } = privateState
  const betToTal = useMemo(() => calculateTwoDifferentBetCount(bet_content), [
    bet_content
  ])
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
