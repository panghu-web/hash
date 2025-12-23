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
          '从万位、千位、百位、十位、个位中任意勾选两个位置，然后选择一个和值，所选2个位置的开奖号码相加之和与所选和值一致，顺序不限(不含对子)，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：勾选位置千位、个位，选择和值6； 开奖号码：*4**2 或 *2**4，均中任二组选和值。'
      }
    ]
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
    isSumValue: true,
    optionalDefaultValue: ['万', '千'],
    optionalDefaultTeamNum: 2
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
