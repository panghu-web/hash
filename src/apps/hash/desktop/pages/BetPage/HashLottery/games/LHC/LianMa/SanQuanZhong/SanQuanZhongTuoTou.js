import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetLHCNumbers from '../../../../components/LiuHeCai/BetLHCNumbers'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'

const introduceOptions = [...baseEnum.lhcIntroduces]

function factorial(n) {
  if (n <= 1) return 1
  let res = 1
  for (let i = 2; i <= n; i++) {
    res *= i
  }
  return res
}
function comb(n, k) {
  if (n < k) return 0
  if (k === 0 || n === k) return 1
  return factorial(n) / (factorial(k) * factorial(n - k))
}
function calcTuoTou(dan, tuo) {
  const dArr = Array.isArray(dan)
    ? Array.from(new Set(dan.map(s => String(s).trim()).filter(s => s !== '')))
    : []
  const tArr = Array.isArray(tuo)
    ? Array.from(new Set(tuo.map(s => String(s).trim()).filter(s => s !== '')))
    : []
  const d = dArr.length
  const t = tArr.length
  if (d === 0 || t === 0 || d + t < 3) return 0
  const part1 = d * comb(t, 2)
  const part2 = comb(d, 2) * t
  return part1 + part2
}

function getCombinations(arr, selectNum) {
  const results = []
  if (selectNum === 1) return arr.map(v => [v])
  arr.forEach((current, index, origin) => {
    const rest = origin.slice(index + 1)
    const combos = getCombinations(rest, selectNum - 1)
    combos.forEach(combo => {
      results.push([current, ...combo])
    })
  })
  return results
}

function generateBetDetails({
  name,
  full_name,
  betList,
  tractorHead,
  odds,
  singleBetAmount
}) {
  const numbers = Array.isArray(betList[0]) ? betList[0] : betList
  const headCount = tractorHead.length
  const needTailCount = 3 - headCount
  if (headCount < 1 || headCount >= 3) {
    return []
  }
  const tailNumbers = numbers.filter(num => !tractorHead.includes(num))
  if (tailNumbers.length < needTailCount) {
    return []
  }
  const tailCombos = getCombinations(tailNumbers, needTailCount)
  return tailCombos.map(tailCombo => {
    const combo = [...tractorHead, ...tailCombo]
    return {
      name,
      full_name,
      content: combo.join(','),
      odds: odds?.join?.('/'),
      amount: singleBetAmount
    }
  })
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
        title: '拖头',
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
    hasTractorHead: true,
    tractorHeadCount: 1
  })
  const {
    betList,
    tractorHead,
    setBetTotal,
    singleBetAmount,
    setBetDetailsList
  } = privateState
  const total = calcTuoTou(
    tractorHead,
    betList[0]?.filter(s => !tractorHead.includes(s))
  )
  useEffect(() => {
    setBetTotal(total)
  }, [total, setBetTotal])

  useEffect(() => {
    setBetDetailsList(
      generateBetDetails({
        name: game?.name,
        full_name: game?.full_name,
        betList: betList,
        tractorHead,
        odds: _odds,
        singleBetAmount
      })
    )
  }, [
    setBetDetailsList,
    singleBetAmount,
    _odds,
    betList,
    game.name,
    game.full_name,
    tractorHead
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
          maxNumbers={10}
          padding="10px"
        />

        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
