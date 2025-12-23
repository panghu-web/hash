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
        desc: '请参考前二/后二玩法，本玩法同时包含前二，后二。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [{ desc: '请参考前二/后二玩法，本玩法同时包含前二，后二。' }]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '直选跨度',
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  }
]

const noteTable = {
  '0': 10,
  '1': 18,
  '2': 16,
  '3': 14,
  '4': 12,
  '5': 10,
  '6': 8,
  '7': 6,
  '8': 4,
  '9': 2
}

export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true
  })
  const { betList, setBetTotal } = privateState
  const total =
    betList.reduce(
      (pre, cur) =>
        pre + cur.reduce((p, c) => Number(p) + Number(noteTable[c]), 0),
      0
    ) * 2
  useEffect(() => {
    setBetTotal(total)
  }, [total, setBetTotal])
  //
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
