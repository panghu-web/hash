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
        title: full_name.slice(2),
        list: ['大', '小']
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

  const num_code = publicState?.game?.num_code
  const position_text = publicState?.game?.position_text
  const introduceOptions = useMemo(
    () => [
      {
        title: '玩法',
        describes: [
          {
            desc: `选择大或小进行投注，只要开奖的第${position_text}名车号的大小(注：1,2,3,4,5为小；6,7,8,9,10为大)与所选项一致即中奖。`
          }
        ]
      },
      {
        title: '中奖',
        describes: [
          {
            desc: `选择大，开奖号码为 ${Array.from(Array(10))
              .map((_, i) => (Number(num_code) === i ? '07' : ' * '))
              .join('')} ，即为中奖。`
          }
        ]
      },
      ...baseEnum.introduces
    ],
    [num_code, position_text]
  )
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
          ruleTypeName="大小"
          formatTrendField="trend"
          trendValueField="trend"
        />
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
