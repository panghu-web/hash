import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetLHCConfrontationNumbers from '../../../../components/LiuHeCai/BetLHCConfrontationNumbers'
import TopOdds from '../../../../components/LiuHeCai/TopOdds'
import BetPanel from '../../../../components/BetPanel'
import GameIntroduceModal from '../../../../components/GameIntroduceModal'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { SHENGXIAO_NUMS_LIST, CURRENT_SHENGXIAO } from 'enum/MarkSix'
import { StartFlex } from 'components/El'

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
function calcCount(groups, NumZodiac, isMiddle) {
  if (!groups || groups.length < 2) return 0
  const danCount = groups[0].length
  const tuoCount = groups[1].length
  if (NumZodiac < danCount) return 0
  return getCombination(tuoCount, NumZodiac - danCount)
}

function generateBetDetails({
  name,
  full_name,
  betList,
  odds,
  singleBetAmount,
  isMiddle,
  numZodiac
}) {
  if (!betList || betList.length < 2) return []

  const tractorHead = betList[0]
  const tuoNumbers = betList[1]

  const danCount = tractorHead.length
  const tuoCount = tuoNumbers.length

  const choose = numZodiac - danCount
  if (choose < 0 || choose > tuoCount) return []

  // 从拖区选 choose 个
  function combination(arr, k) {
    const res = []
    function dfs(start, path) {
      if (path.length === k) {
        res.push([...path])
        return
      }
      for (let i = start; i < arr.length; i++) {
        path.push(arr[i])
        dfs(i + 1, path)
        path.pop()
      }
    }
    dfs(0, [])
    return res
  }

  const combos = combination(tuoNumbers, choose)
  const result = []

  combos.forEach(c => {
    const finalCombo = [...tractorHead, ...c]
    let finalOdds = odds[0]
    if (isMiddle && odds.length > 1 && CURRENT_SHENGXIAO) {
      finalOdds = finalCombo.includes(CURRENT_SHENGXIAO) ? odds[1] : odds[0]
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
        title: '生肖连拖头',
        list: SHENGXIAO_NUMS_LIST.map((s, i) => ({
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
    game?.num_zodiac,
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
        numZodiac: game?.num_zodiac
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
    game.num_zodiac
  ])
  return (
    <GameLayout style={{ gap: '10px' }}>
      <BetLHCConfrontationNumbers
        item={betOptions[0]}
        privateState={privateState}
        publicState={publicState}
        sectionIndex={0}
        maxNumbers={game?.max_numbers}
        extra={
          <StartFlex>
            <StartFlex width="auto" style={{ gap: '10px' }}>
              <TopOdds odds={[_odds[0]]} width="auto" />
              {Boolean(_odds[1]) && (
                <TopOdds
                  extraText={CURRENT_SHENGXIAO}
                  odds={[_odds[1]]}
                  width="auto"
                />
              )}
            </StartFlex>
          </StartFlex>
        }
      />
      <BetPanel {...props} privateState={privateState} />
      <GameIntroduceModal
        {...props}
        privateState={privateState}
        introduceOptions={introduceOptions}
      />
    </GameLayout>
  )
}
