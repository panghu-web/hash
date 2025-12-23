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
    title: '直选跨度',
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  }
]

const noteTable = {
  '0': 10,
  '1': 54,
  '2': 96,
  '3': 126,
  '4': 144,
  '5': 150,
  '6': 144,
  '7': 126,
  '8': 96,
  '9': 54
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
