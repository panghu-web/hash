import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetLHCNumbers from '../../../../components/LiuHeCai/BetLHCNumbers'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'

const introduceOptions = [...baseEnum.lhcIntroduces]

function calcFuShi(nums) {
  const uniqueNums = Array.from(new Set(nums.filter(s => s.trim() !== '')))
  const n = uniqueNums.length
  return n < 3 ? 0 : (n * (n - 1) * (n - 2)) / 6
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
  odds,
  singleBetAmount
}) {
  const numbers = Array.isArray(betList[0]) ? betList[0] : betList
  if (numbers.length < 3) return []
  const combos = getCombinations(numbers, 3)
  return combos.map(combo => ({
    name,
    full_name,
    content: combo.join(','),
    odds: odds?.join?.('/'),
    amount: singleBetAmount
  }))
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
        title: '复式',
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
    isSumValue: true
  })
  const {
    betList,
    setBetTotal,
    singleBetAmount,
    setBetDetailsList
  } = privateState
  const total = calcFuShi(betList[0])
  useEffect(() => {
    setBetTotal(total)
  }, [total, setBetTotal])
  useEffect(() => {
    setBetDetailsList(
      generateBetDetails({
        name: game?.name,
        full_name: game?.full_name,
        betList,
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
