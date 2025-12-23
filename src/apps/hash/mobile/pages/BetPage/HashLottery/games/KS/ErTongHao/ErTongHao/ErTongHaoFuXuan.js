import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetGroupDices from '../../../../components/BetGroupDices'
import BetPanel from '../../../../components/BetPanel'
import GameIntroduceModal from '../../../../components/GameIntroduceModal'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'

const introduceOptions = [
  {
    title: '玩法',
    describes: [
      {
        desc:
          '二同号复选是指对三个号码中两个指定的相同号码和一个任意号码进行投注'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：投注号码为11？，当期开奖结果包含11，视为中奖，如果开奖号为三同号则不中奖'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '选号区',
    list: ['1', '2', '3', '4', '5', '6'],
    group: ['n11', 'n22', 'n33', 'n44', 'n55', 'n66']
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
  const betToTal = useMemo(
    () => betList.reduce((pre, cur) => pre + cur.length, 0),
    [betList]
  )
  useEffect(() => {
    setBetTotal(betToTal)
  }, [betToTal, setBetTotal])

  return (
    <GameLayout>
      {betOptions.map((item, index) => {
        return (
          <BetGroupDices
            key={index}
            item={item}
            privateState={privateState}
            publicState={publicState}
            sectionIndex={index}
          />
        )
      })}
      <BetPanel {...props} privateState={privateState} />
      <GameIntroduceModal
        {...props}
        privateState={privateState}
        introduceOptions={introduceOptions}
      />
    </GameLayout>
  )
}
