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
        desc: '请参考前三/中三/后玩法，本玩法同时包含前三，中三，后三。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc: '请参考前三/中三/后玩法，本玩法同时包含前三，中三，后三。'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '组选和值',
    list: Array.from(Array(26)).map((s, i) => `${i + 1}`)
  }
]
const noteTable = {
  '1': 1,
  '2': 2,
  '3': 2,
  '4': 4,
  '5': 5,
  '6': 6,
  '7': 8,
  '8': 10,
  '9': 11,
  '10': 13,
  '11': 14,
  '12': 14,
  '13': 15,
  '14': 15,
  '15': 14,
  '16': 14,
  '17': 13,
  '18': 11,
  '19': 10,
  '20': 8,
  '21': 6,
  '22': 5,
  '23': 4,
  '24': 2,
  '25': 2,
  '26': 1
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
    ) * 3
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
