import React, { useEffect } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetSingleSpecial from '../../../../components/BetSingleSpecial'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import HashLottery from '../../../../components/HashLottery'

const betOptions = [
  {
    title: '龙虎斗',
    list: ['龙', '虎']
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

  const [s1, s2] = publicState.game?.name?.split('') || []
  const introduceOptions = [
    {
      title: '玩法',
      describes: [
        {
          desc: `开奖号码${s1}位＞${s2}位为龙，${s1}位＜${s2}位为虎。`
        }
      ]
    },
    {
      title: '中奖',
      describes: [
        {
          desc:
            '投注方案：选择龙；开奖号码为54321，即为中奖、选择虎；开奖号码为12345，即为中奖'
        }
      ]
    },
    ...baseEnum.introduces
  ]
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
        <HashLottery
          publicState={publicState}
          ruleTypeName="龙虎"
          formatTrendField="trend"
          trendValueField="trend"
        />
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
