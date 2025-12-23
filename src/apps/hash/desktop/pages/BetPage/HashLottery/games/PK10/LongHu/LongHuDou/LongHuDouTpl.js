import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetSingleSpecial from '../../../../components/BetSingleSpecial'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import HashLottery from '../../../../components/HashLottery'

export default props => {
  const { publicState } = props
  const full_name = publicState?.game?.full_name
  const betOptions = useMemo(
    () => [
      {
        title: full_name,
        list: ['龙', '虎']
      }
    ],
    [full_name]
  )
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

  const [s1, s2] = publicState?.game?.position_text?.split(',') || []
  const introduceOptions = [
    {
      title: '玩法',
      describes: [
        {
          desc: `开奖结果的位置比较车号大小。位置靠前的车号大于位置靠后的车号则为龙，反之为虎。`
        }
      ]
    },
    {
      title: '中奖',
      describes: [
        {
          desc: `开奖第${s1}名车号 > 第${s2}名车号，则『龙』中奖，开奖第${s1}名车号 < 第${s2}名车号，则『虎』中奖。`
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
