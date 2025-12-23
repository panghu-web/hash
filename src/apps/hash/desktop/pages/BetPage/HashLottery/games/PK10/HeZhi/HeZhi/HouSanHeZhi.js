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
        desc:
          '所选数值等于开奖号码的第八名、第九名、第十名三个数字相加之和，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc: '投注 06，开奖号码为* * * * * * * 01 02 03, 即为中奖。'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '后三和值',
    list: Array.from({ length: 27 - 6 + 1 }, (_, i) =>
      String(i + 6).padStart(2, '0')
    )
  }
]

export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true
  })
  const { betList, setBetTotal } = privateState
  const total = betList.reduce((pre, cur) => pre + cur.length, 0)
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
