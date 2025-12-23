import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetLHCNumbers from '../../../../components/LiuHeCai/BetLHCNumbers'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'

const introduceOptions = [...baseEnum.lhcIntroduces]

function calcLHCMiddleByNumbers(numbers) {
  const n = numbers.length
  if (n < 2) return 0
  return (n * (n - 1)) / 2
}

function generateBetDetails(params) {
  const numbers = params.betList.reduce((acc, cur) => acc.concat(cur), []);
  const result = [];
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      result.push({
        name: params.name,
        full_name: params.full_name,
        content: numbers[i] + ',' + numbers[j], 
        odds: params?.odds?.join?.('/'),
        amount: params.singleBetAmount
      });
    }
  }
  return result;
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
  const total = calcLHCMiddleByNumbers(betList[0])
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
              padding='10px'
            />

        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
