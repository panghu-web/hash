import React, { useEffect } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetSpecial from '../../../../components/BetSpecial'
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
          '所选的号码特殊属性和开奖号码中3位的属性一致，即为中奖。其中：1.顺子号的百、十位、个位不分顺序（特殊号码：019、089也是顺子号）；2.对子号指的是开奖号码的后三位当中，任意2位数字相同的三位数号码；3.豹子号指的是开奖号码的后三位中，三个数字相同的三位数号码。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：豹子；开奖号码后三位：三个数字全部相同，即中得豹子。投注方案：顺子；开奖号码后三位：为连续数字，例如678，即中得顺子。投注方案：对子；开奖号码后三位：3个数字中有2个数字相同，即中得对子。'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '特殊号',
    list: ['豹子', '顺子', '对子']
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
            <BetSpecial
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
