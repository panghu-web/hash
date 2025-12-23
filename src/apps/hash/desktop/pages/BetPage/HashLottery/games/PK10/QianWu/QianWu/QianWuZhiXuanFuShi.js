import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetNumbers from '../../../../components/BetNumbers'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { countPermutations } from 'utils'

const introduceOptions = [
  {
    title: '玩法',
    describes: [
      {
        desc:
          '从第一名、第二名、第三名、第四名、第五名各选一个或多个号码，号码和位置都对应开奖号即中奖（如第一8第二6第三7第四1第五2 开奖08 06 07 01 02*****））'
      }
    ]
  },
  {
    title: '中奖',
    describes: [
      {
        desc:
          '第一名选择01，第二名选择02，第三名选择03，第四名选择04，第五名选择05,开奖号码 01 02 03 04 05 * * * * * * *，即为中奖。'
      }
    ]
  },
  ...baseEnum.introduces
]
const betOptions = [
  {
    title: '冠军',
    numCode: 0,
    list: Array.from(Array(10)).map((_, i) => String(i + 1).padStart(2, '0'))
  },
  {
    title: '亚军',
    numCode: 1,
    list: Array.from(Array(10)).map((_, i) => String(i + 1).padStart(2, '0'))
  },
  {
    title: '季军',
    numCode: 2,
    list: Array.from(Array(10)).map((_, i) => String(i + 1).padStart(2, '0'))
  },
  {
    title: '第四名',
    numCode: 3,
    list: Array.from(Array(10)).map((_, i) => String(i + 1).padStart(2, '0'))
  },
  {
    title: '第五名',
    numCode: 4,
    list: Array.from(Array(10)).map((_, i) => String(i + 1).padStart(2, '0'))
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
  const betToTal = useMemo(() => countPermutations(betList), [betList])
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
        {betOptions.map((item, index) => {
          return (
            <BetNumbers
              key={index}
              item={item}
              privateState={privateState}
              publicState={publicState}
              sectionIndex={index}
              span={10}
            />
          )
        })}
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
