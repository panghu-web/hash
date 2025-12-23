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
  let result = 1
  for (let i = 0; i < n; i++) {
    result *= m - i
    result /= i + 1
  }
  return result
}

// 通用计算函数
function calcCount(groups, numZodiac, isMiddle) {
  if (!groups || groups.length === 0) return 0
  const totalSelected = groups.flat().length
  if (totalSelected === 0) return 0
  const bets = getCombination(totalSelected, numZodiac)
  return bets
}

function generateBetDetails({
  name,
  full_name,
  betList,
  odds,
  singleBetAmount,
  numZodiac,
  isMiddle,
}) {
  const numbers = Array.isArray(betList[0]) ? betList[0] : betList;
  function combination(arr, k) {
    const result = [];
    function dfs(start, path) {
      if (path.length === k) {
        result.push([...path]);
        return;
      }
      for(let i = start; i < arr.length; i++) {
        path.push(arr[i]);
        dfs(i + 1, path);
        path.pop();
      }
    }
    dfs(0, []);
    return result;
  }
  const combos = combination(numbers, numZodiac);
  return combos.map(combo => ({
    name,
    full_name,
    content: combo.join(','),
    odds: combo.some(i => i === CURRENT_SHENGXIAO) && isMiddle ? odds[1] : odds[0],
    amount: singleBetAmount
  }));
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
        title: '生肖连复式',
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
    isSumValue: true
  })
  const {
    betList,
    setBetTotal,
    singleBetAmount,
    setBetDetailsList
  } = privateState
  const total = calcCount(betList, game?.num_zodiac, game?.is_middle)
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
