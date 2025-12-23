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
    title: '组选和值',
    list: Array.from(Array(17)).map((s, i) => `${i + 1}`)
  }
]
const noteTable = {
  '1': 1,
  '2': 1,
  '3': 2,
  '4': 2,
  '5': 3,
  '6': 3,
  '7': 4,
  '8': 4,
  '9': 5,
  '10': 4,
  '11': 4,
  '12': 3,
  '13': 3,
  '14': 2,
  '15': 2,
  '16': 1,
  '17': 1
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
