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
          '冠军号+亚军号=冠亚和值 选择和大、和小、和单、和双进行投注。（>11为和大，<=11为和小，单数为和单，双数为和双。）,如果开奖号码的冠亚和值的属性与投注的属性一致,则视为中奖。'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc: '投注冠亚和值 和大，开奖号码为06  07 * * * * * * * *, 即为中奖。'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '冠亚大小单双',
    list: ['和大', '和小', '和单', '和双']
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
              span={4}
            />
          )
        })}
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
