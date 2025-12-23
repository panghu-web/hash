import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetLHCNumbers from '../../../../components/LiuHeCai/BetLHCNumbers'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'

const introduceOptions = [...baseEnum.lhcIntroduces]

function getCombination(m, n) {
  if (n > m || n < 0) return 0
  let res = 1
  for (let i = 0; i < n; i++) {
    res *= m - i
    res /= i + 1
  }
  return res
}

function calcCount(groups, numMiss, isMiddle) {
  if (!groups || groups.length < 2) return 0
  const danCount = groups[0].length
  const tuoCount = groups[1].length
  if (numMiss < danCount) return 0
  return getCombination(tuoCount, numMiss - danCount)
}

function generateBetDetails({
  name,
  full_name,
  betList,
  odds,
  singleBetAmount,
  numMiss
}) {
  if (!Array.isArray(betList) || betList.length < 2) return []
  const danList = betList[0] || []
  const tuoList = betList[1] || []
  const danCount = danList.length
  const tuoCount = tuoList.length
  const choose = numMiss - danCount
  if (choose < 0 || choose > tuoCount) return []
  function combination(arr, k) {
    const result = []
    function dfs(start, path) {
      if (path.length === k) {
        result.push([...path])
        return
      }
      for (let i = start; i < arr.length; i++) {
        path.push(arr[i])
        dfs(i + 1, path)
        path.pop()
      }
    }
    dfs(0, [])
    return result
  }
  const combos = combination(tuoList, choose)
  const result = combos.map(c => {
    const contentArr = [...danList, ...c]
    return {
      name,
      full_name,
      content: contentArr.join(','),
      odds: odds?.join?.('/'),
      amount: singleBetAmount
    }
  })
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
        title: '全不中拖头',
        list: Array.from(Array(49)).map((_, i) => ({
          value: String(i + 1).padStart(2, '0'),
          odds: _odds?.join?.('/')
        }))
      }
    ],
    [_odds]
  )
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true,
    hasTractorHead: true
    // tractorHeadCount: 4
  })
  const {
    betList,
    tractorHead,
    setBetTotal,
    setBetDetailsList,
    singleBetAmount
  } = privateState
  const total = calcCount(
    [tractorHead, betList?.[0]?.filter?.(s => !tractorHead.includes(s))],
    game?.num_miss,
    game?.is_middle
  )
  useEffect(() => {
    setBetTotal(total)
  }, [total, setBetTotal])
  useEffect(() => {
    setBetDetailsList(
      generateBetDetails({
        name: game?.name,
        full_name: game?.full_name,
        betList: [
          tractorHead,
          betList?.[0]?.filter?.(s => !tractorHead.includes(s))
        ],
        odds: _odds,
        singleBetAmount,
        isMiddle: game?.is_middle,
        numMiss: game?.num_miss
      })
    )
  }, [
    setBetDetailsList,
    singleBetAmount,
    _odds,
    betList,
    tractorHead,
    game.name,
    game.full_name,
    game.is_middle,
    game.num_miss
  ])
  return (
    <GameLayout>
      <Combination
        introduceOptions={introduceOptions}
        privateState={privateState}
        {...props}
      >
        <BetLHCNumbers
          item={betOptions[0]}
          privateState={privateState}
          publicState={publicState}
          sectionIndex={0}
          span={15}
          maxNumbers={game?.max_numbers}
          padding="10px"
        />

        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
