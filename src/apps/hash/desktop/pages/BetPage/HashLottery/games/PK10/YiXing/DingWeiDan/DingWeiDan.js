import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetNumbers from '../../../../components/BetNumbers'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'

const introduceOptions = [
  {
    title: '玩法',
    describes: [
      {
        desc: '第一名选择01，开奖号码为"01*********"即为中奖'
      }
    ]
  },
  {
    title: '中奖',
    describes: [{ desc: '第一名选择01，开奖号码为"01*********"即为中奖' }]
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
  },
  {
    title: '第六名',
    numCode: 5,
    list: Array.from(Array(10)).map((_, i) => String(i + 1).padStart(2, '0'))
  },
  {
    title: '第七名',
    numCode: 6,
    list: Array.from(Array(10)).map((_, i) => String(i + 1).padStart(2, '0'))
  },
  {
    title: '第八名',
    numCode: 7,
    list: Array.from(Array(10)).map((_, i) => String(i + 1).padStart(2, '0'))
  },
  {
    title: '第九名',
    numCode: 8,
    list: Array.from(Array(10)).map((_, i) => String(i + 1).padStart(2, '0'))
  },
  {
    title: '第十名',
    numCode: 9,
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
  const betToTal = useMemo(
    () => betList.reduce((pre, cur) => pre + cur.length, 0),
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
