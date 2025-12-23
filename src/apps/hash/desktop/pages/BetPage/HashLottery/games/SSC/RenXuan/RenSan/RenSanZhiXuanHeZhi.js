import React, { useEffect } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetNumbers from '../../../../components/BetNumbers'
import BetPosition from '../../../../components/BetPosition'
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
          '从万位、千位、百位、十位、个位中任意勾选三个位置，然后选择一个和值，所选3个位置的开奖号码相加之和与所选和值一致，且顺序一致，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：勾选位置万位、千位、个位，选择和值8； 开奖号码：22**4，即中任三直选和值。'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '直选和值',
    list: Array.from(Array(28)).map((s, i) => `${i}`)
  }
]
const noteTable = {
  '0': 1,
  '1': 3,
  '2': 6,
  '3': 10,
  '4': 15,
  '5': 21,
  '6': 28,
  '7': 36,
  '8': 45,
  '9': 55,
  '10': 63,
  '11': 69,
  '12': 73,
  '13': 75,
  '14': 75,
  '15': 73,
  '16': 69,
  '17': 63,
  '18': 55,
  '19': 45,
  '20': 36,
  '21': 28,
  '22': 21,
  '23': 15,
  '24': 10,
  '25': 6,
  '26': 3,
  '27': 1
}

export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true,
    optionalDefaultValue: ['万', '千', '百'],
    optionalDefaultTeamNum: 3
  })
  const { optionalTotalNum, betList, setBetTotal } = privateState
  const total =
    betList.reduce(
      (pre, cur) =>
        pre + cur.reduce((p, c) => Number(p) + Number(noteTable[c]), 0),
      0
    ) * optionalTotalNum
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
        <BetPosition privateState={privateState} publicState={publicState} />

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
