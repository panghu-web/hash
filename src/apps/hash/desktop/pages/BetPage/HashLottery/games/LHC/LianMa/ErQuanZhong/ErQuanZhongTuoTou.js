import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetLHCNumbers from '../../../../components/LiuHeCai/BetLHCNumbers'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'

const introduceOptions = [...baseEnum.lhcIntroduces]

function generateBetDetails(params) {
  const tractorHead = params.tractorHead; 
  const dragNumbersRaw = params.betList.reduce((acc, cur) => acc.concat(cur), []);
  const dragNumbers = dragNumbersRaw.filter(function(num) {
    return tractorHead.indexOf(num) === -1;
  });
  const result = [];
  for (let i = 0; i < tractorHead.length; i++) {
    for (let j = 0; j < dragNumbers.length; j++) {
      result.push({
        name: params.name,
        full_name: params.full_name,
        content: tractorHead[i] + ',' + dragNumbers[j],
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
    hasTractorHead: true
  })
  const {
    betList,
    setBetTotal,
    tractorHead,
    singleBetAmount,
    setBetDetailsList
  } = privateState
  const total = betList[0]?.length - 1 > 0 ? betList[0]?.length - 1 : 0
  useEffect(() => {
    setBetTotal(total)
  }, [total, setBetTotal])
  useEffect(() => {
    setBetDetailsList(
      generateBetDetails({
        name: game?.name,
        full_name: game?.full_name,
        betList:betList,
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
              padding='10px'
            />

        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
