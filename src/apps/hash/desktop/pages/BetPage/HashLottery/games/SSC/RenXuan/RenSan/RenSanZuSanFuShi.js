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
          '从万位、千位、百位、十位、个位中任意勾选两个位置，然后从0-9中选择两个号码组成两注，所选2个位置的开奖号码与所选号码一致，顺序不限，即为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：勾选位置万位、千位、个位，选择号码18； 开奖号码：11**8 或 18**1，均中任三组三。'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '组三复式',
    list: Array.from(Array(10)).map((s, i) => `${i}`)
  }
]

export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true,
    optionalDefaultValue: ['万', '千', '百'],
    optionalDefaultTeamNum: 3
  })
  const { bet_content, setBetTotal, optionalTotalNum } = privateState
  const count = (bet_content?.includes('|')
    ? bet_content?.split('|')?.[1]
    : bet_content
  )?.replace(/,/g, '')?.length
  const total = count * (count - 1) * optionalTotalNum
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
