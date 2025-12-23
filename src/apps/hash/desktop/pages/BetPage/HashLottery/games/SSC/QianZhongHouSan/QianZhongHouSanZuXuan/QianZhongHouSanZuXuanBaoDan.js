import React, { useEffect } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetSingleNumbers from '../../../../components/BetSingleNumbers'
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
    title: '组选包胆',
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  }
]

export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: false
  })
  const { betList, setBetTotal } = privateState
  const total = betList.reduce((p, c) => p * c.length * 54, 1)
  useEffect(() => {
    setBetTotal(total > 1 ? total * 3 : 0)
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
            <BetSingleNumbers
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
