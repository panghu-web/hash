import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetLHCConfrontationNumbers from '../../../../components/LiuHeCai/BetLHCConfrontationNumbers'
import TopOdds from '../../../../components/LiuHeCai/TopOdds'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { WEISHU_NUMS_LIST } from 'enum/MarkSix'
import { CenterFlex } from 'components/El'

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
function calcCount(groups, numMantissa, isMiddle) {
  if (!groups || groups.length < 2) return 0
  const danCount = groups[0].length
  const tuoCount = groups[1].length
  if (numMantissa < danCount) return 0
  return getCombination(tuoCount, numMantissa - danCount)
}
function generateBetDetails({
  name,
  full_name,
  betList,
  odds,
  singleBetAmount,
  isMiddle,
  numMantissa
}) {
  if (!Array.isArray(betList) || betList.length < 2) return []
  const danList = betList[0] || []
  const tuoList = betList[1] || []
  const danCount = danList.length
  const tuoCount = tuoList.length
  const choose = numMantissa - danCount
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
  const result = []
  combos.forEach(c => {
    const finalCombo = [...danList, ...c]
    let finalOdds = odds[0]
    if (!isMiddle && odds.length > 1) {
      finalOdds = finalCombo.includes('0尾') ? odds[1] : odds[0]
    }
    result.push({
      name,
      full_name,
      content: finalCombo.join(','),
      odds: finalOdds,
      amount: singleBetAmount
    })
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
        title: '尾数连拖头',
        list: WEISHU_NUMS_LIST.map((s, i) => ({
          value: s.team,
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
    hasTractorHead: true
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
    game?.num_mantissa,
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
        numMantissa: game?.num_mantissa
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
    game.num_mantissa
  ])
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
          maxNumbers={game?.max_numbers}
          span={2}
          padding="10px 20px"
          gridGap="10px 50px"
          extra={
            <CenterFlex width="auto" style={{ gap: '10px' }}>
              <TopOdds odds={[_odds[0]]} />
              {Boolean(_odds[1]) && (
                <TopOdds extraText={'0尾'} odds={[_odds[1]]} />
              )}
            </CenterFlex>
          }
        />
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
