import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetNumbers from '../../../../components/BetNumbers'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { comb } from 'utils'

const numList = Array.from(Array(11)).map((_, i) =>
  String(i + 1).padStart(2, '0')
)

function calc11x5Optional(playType, selectedNumbers) {
  const n = selectedNumbers.length
  const k = playType
  return comb(n, k)
}

export default props => {
  const { publicState } = props
  const { game } = publicState
  const { winning, num_count } = game
  const [first, second] = useMemo(() => num_count?.split(',') || [], [
    num_count
  ])
  const introduceOptions = useMemo(
    () => [
      {
        title: '玩法',
        describes: [
          {
            desc: `从01-11共11个号码中选择${first}个号码进行购买，只要当期顺序摇出的5个开奖号码中包含所选号码，即为中奖。`
          }
        ]
      },
      {
        title: '中奖',
        describes: [
          {
            desc: winning
          }
        ]
      },
      ...baseEnum.introduces
    ],
    [first, winning]
  )
  const betOptions = useMemo(
    () => [
      {
        title: `选${first}中${second}`,
        list: numList
      }
    ],
    [first, second]
  )
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true
  })
  const { betList, setBetTotal } = privateState
  const betToTal = useMemo(() => calc11x5Optional(Number(first), betList[0]), [
    first,
    betList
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
