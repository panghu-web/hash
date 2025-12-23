import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetLHCConfrontationNumbers from '../../../../components/LiuHeCai/BetLHCConfrontationNumbers'
import TopOdds from '../../../../components/LiuHeCai/TopOdds'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { WEISHU_NUMS_LIST } from 'enum/MarkSix'

const introduceOptions = [...baseEnum.lhcIntroduces]

function calcWeiShuDuiPeng(shengXiaoArr) {
  let total = 0
  for (let i = 0; i < shengXiaoArr.length - 1; i++) {
    for (let j = i + 1; j < shengXiaoArr.length; j++) {
      total += shengXiaoArr[i] * shengXiaoArr[j]
    }
  }
  return total
}

function generateBetDetails(params) {
  const groupA = params.betList[0] || []
  const groupB = params.betList[1] || []
  const result = []
  for (let i = 0; i < groupA.length; i++) {
    for (let j = 0; j < groupB.length; j++) {
      if (groupA[i] === groupB[j]) continue // 忽略相同号码
      result.push({
        name: params.name,
        full_name: params.full_name,
        content: groupA[i] + ',' + groupB[j],
        odds: params?.odds?.join?.('/'),
        amount: params.singleBetAmount
      })
    }
  }
  return result
}

export default props => {
  const { publicState } = props
  const { formatShowOdds, game = {} } = publicState
  const odds = useMemo(() => game?.odds?.split('|') || [], [game.odds])
  const _odds = useMemo(() => odds?.map(s => formatShowOdds(s)), [
    odds,
    formatShowOdds
  ])
  const betOptions = useMemo(
    () => [
      {
        title: '尾数对碰',
        list: WEISHU_NUMS_LIST.map((s, i) => ({
          value: s.nums?.join(','),
          extra: s
        }))
      }
    ],
    []
  )
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true,
    sumValuedelimiter: '|'
  })
  const {
    betList,
    setBetTotal,
    singleBetAmount,
    setBetDetailsList
  } = privateState
  const total = calcWeiShuDuiPeng(betList[0]?.map(s => s?.split(',')?.length))
  useEffect(() => {
    setBetTotal(total)
  }, [total, setBetTotal])

  useEffect(() => {
    setBetDetailsList(
      generateBetDetails({
        name: game?.name,
        full_name: game?.full_name,
        betList: betList?.[0]?.map(s => s?.split(',')),
        odds: _odds,
        singleBetAmount
      })
    )
  }, [setBetDetailsList, singleBetAmount, _odds, betList, game.name, game.full_name])

  return (
    <GameLayout>
      <Combination
        introduceOptions={introduceOptions}
        privateState={privateState}
        {...props}
      >
        <BetLHCConfrontationNumbers
          item={betOptions[0]}
          privateState={privateState}
          publicState={publicState}
          sectionIndex={0}
          maxNumbers={2}
          span={2}
          padding="10px 20px"
          gridGap="10px 50px"
          extra={<TopOdds odds={_odds} />}
        />
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
