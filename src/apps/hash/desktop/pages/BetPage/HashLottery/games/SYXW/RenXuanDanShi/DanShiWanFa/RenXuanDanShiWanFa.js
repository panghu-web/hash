import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import ElevenInput from '../../../../components/ElevenInput'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'

const betOptions = [
  {
    title: `单式玩法`,
    list: []
  }
]

export default props => {
  const { publicState } = props
  const { game } = publicState
  const { winning, num_count } = game
  const [first] = useMemo(() => num_count?.split(',') || [], [num_count])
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

  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true
  })
  const { betList, setBetTotal } = privateState
  const total = betList.reduce((p, c) => p + c.length, 0)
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
        <ElevenInput
          privateState={privateState}
          publicState={publicState}
          sectionIndex={0}
          singleBetLength={Number(first)}
          isOrder={true}
        />
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
