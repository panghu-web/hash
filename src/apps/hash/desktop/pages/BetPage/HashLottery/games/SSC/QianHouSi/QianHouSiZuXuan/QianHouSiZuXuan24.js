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
        desc: '请参考四星玩法，本玩法同时包含前四，后四。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [{ desc: '请参考四星玩法，本玩法同时包含前四，后四。' }]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '组选24',
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  }
]
function combo(n) {
  if (n < 4) {
    return 0
  }
  return (n * (n - 1) * (n - 2) * (n - 3)) / 24
}

export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true
  })
  const { bet_content, setBetTotal } = privateState
  const count = (bet_content?.includes('|')
    ? bet_content?.split('|')?.[1]
    : bet_content
  )?.replace(/,/g, '')?.length
  const total = combo(count) * 2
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
