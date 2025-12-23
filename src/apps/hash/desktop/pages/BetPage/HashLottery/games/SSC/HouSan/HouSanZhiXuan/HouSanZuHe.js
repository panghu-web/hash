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
          '从百位、十位、个位中至少各选一个号码组成1-3行的组合共三注，当百位号码与开奖号码相同，则中1个三等奖；当个位十位号码与开奖号码相同，则中1个三等奖以及1个二等奖，以此类推，最高可中3个奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：后三组合示例，如购买：6+7+8，该票共6元，由以下3注：678（三星）、78（两星）、8（一星）构成。开奖号码：45678，即可后三星、二星、一星各一注'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '百',
    numCode: 2,
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  },
  {
    title: '十',
    numCode: 3,
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  },
  {
    title: '个',
    numCode: 4,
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
  const total = betList.reduce((p, c) => p * c.length, 3)
  useEffect(() => {
    setBetTotal(total > 1 ? total : 0)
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
