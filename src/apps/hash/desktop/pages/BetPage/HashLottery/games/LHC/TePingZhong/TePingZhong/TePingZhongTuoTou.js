import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetLHCNumbers from '../../../../components/LiuHeCai/BetLHCNumbers'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'

const introduceOptions = [...baseEnum.lhcIntroduces]

function combination(n, m) {
  if (m > n) return 0;
  if (m === 0 || n === m) return 1;
  let res = 1;
  for (let i = 1; i <= m; i++) {
    res = (res * (n - i + 1)) / i;
  }
  return res;
}
function calcCount(betList, tractorHead, selectedCount) {
  const numbers = Array.isArray(betList[0]) ? betList[0] : betList;
  const headCount = tractorHead.length;
  const needTailCount = selectedCount - headCount;
  if (needTailCount < 0) return 0;
  const tailNumbers = numbers.filter(num => !tractorHead.includes(num));
  if (tailNumbers.length < needTailCount) return 0;
  return combination(tailNumbers.length, needTailCount);
}
function getCombinations(arr, selectNum) {
  const results = [];
  if (selectNum === 1) return arr.map(v => [v]);
  arr.forEach((current, index, origin) => {
    const rest = origin.slice(index + 1);
    const combos = getCombinations(rest, selectNum - 1);
    combos.forEach(combo => {
      results.push([current, ...combo]);
    });
  });
  return results;
}
function generateBetDetails({
  name,
  full_name,
  betList,
  tractorHead,
  selectedCount,
  odds,
  singleBetAmount
}) {
  const numbers = Array.isArray(betList[0]) ? betList[0] : betList;
  const headCount = tractorHead.length;
  const needTailCount = selectedCount - headCount;
  if (needTailCount < 0) return [];
  const tailNumbers = numbers.filter(num => !tractorHead.includes(num));
  if (tailNumbers.length < needTailCount) return [];
  const tailCombos = getCombinations(tailNumbers, needTailCount);
  return tailCombos.map(tailCombo => {
    const combo = [...tractorHead, ...tailCombo];
    return {
      name,
      full_name,
      content: combo.join(','),
      odds: odds?.join?.('/'),
      amount: singleBetAmount
    };
  });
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
        title: '特平中拖头',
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
  })
  const {
    betList,
    tractorHead,
    setBetTotal,
    singleBetAmount,
    setBetDetailsList
  } = privateState
  const total = calcCount(betList, tractorHead, game?.num_miss)
  useEffect(() => {
    setBetTotal(total)
  }, [total, setBetTotal])

  useEffect(() => {
    setBetDetailsList(
      generateBetDetails({
        name: game?.name,
        full_name: game?.full_name,
        betList,
        tractorHead,
        odds: _odds,
        singleBetAmount,
        selectedCount: game?.num_miss
      })
    )
  }, [
    setBetDetailsList,
    singleBetAmount,
    _odds,
    betList,
    game.name,
    game.full_name,
    game.num_miss,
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
              maxNumbers={game?.max_numbers}
              padding='10px'
            />

        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
