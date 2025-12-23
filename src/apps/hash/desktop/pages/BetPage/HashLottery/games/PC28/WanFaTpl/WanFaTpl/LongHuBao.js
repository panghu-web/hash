import React, { useEffect } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetSingleSpecial from '../../../../components/BetSingleSpecial'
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
          '投注号码的属性和开奖号码相同即为中奖；龙号码：00/03/06/09/12/15/18/21/24/27;虎号码：01/04/07/10/13/16/19/22/25;豹号码：02/05/08/11/14/17/20/23/26'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案为龙，开奖号为03即为中奖；投注方案为虎，开奖号为04即为中奖；投注方案为豹，开奖号为05即为中奖；'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '特殊号',
    list: ['龙', '虎', '豹']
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
            <BetSingleSpecial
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
