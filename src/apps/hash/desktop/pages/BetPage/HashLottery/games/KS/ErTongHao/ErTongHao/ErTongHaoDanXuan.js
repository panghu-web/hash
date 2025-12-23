import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetGroupDices from '../../../../components/BetGroupDices'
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
          '二同号单选是指对三个号码中两个指定的相同号码和一个指定的不同号码进行投注'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '投注方案：投注号码为113，当期开奖结果为113，视为中奖，如果开奖号为三同号则不中奖'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '同号区',
    list: ['1', '2', '3', '4', '5', '6'],
    group: ['11', '22', '33', '44', '55', '66']
  },
  {
    title: '不同区',
    list: ['1', '2', '3', '4', '5', '6'],
    group: ['1', '2', '3', '4', '5', '6']
  }
]

function calculateTwoSameSingleBetCount(differentCount = 0, sameCount = 0) {
  return differentCount * sameCount
}

export default props => {
  const { publicState } = props
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: false
  })
  const { betList, setBetTotal } = privateState
  const betToTal = useMemo(
    () =>
      calculateTwoSameSingleBetCount(betList[0]?.length, betList[1]?.length),
    [betList]
  )
  useEffect(() => {
    setBetTotal(betToTal)
  }, [betToTal, setBetTotal])

  return (
    <GameLayout>
      <Combination
        introduceOptions={introduceOptions}
        privateState={privateState}
        {...props}
      >
        <BetGroupDices
          item={betOptions[0]}
          privateState={privateState}
          publicState={publicState}
          sectionIndex={0}
          associatedRadioIndex={1}
          span={6}
        />
        <BetGroupDices
          item={betOptions[1]}
          privateState={privateState}
          publicState={publicState}
          sectionIndex={1}
          associatedRadioIndex={0}
          span={6}
        />
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
