import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetLHCCards from '../../../../components/LiuHeCai/BetLHCCards'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { BOSE } from 'enum/MarkSix'
import { Grid } from 'components/El'

const introduceOptions = [...baseEnum.lhcIntroduces]

const BOSE_COLOR_MAP = {
  红波: '#cf2020',
  蓝波: '#5180f6',
  绿波: '#24b3a2'
}

function generateBetDetails({
  name,
  full_name,
  betList,
  odds,
  singleBetAmount
}) {
  const oddsMap = {
    红波: odds[0],
    蓝波: odds[1],
    绿波: odds[2]
  }
  const numbers = Array.isArray(betList[0]) ? betList[0] : betList
  return numbers.map(item => ({
    name,
    full_name,
    content: item,
    odds: oddsMap[item] || 0,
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
        title: '波色',
        list: Object.keys(BOSE).map((s, i) => ({
          title: s,
          value: s,
          formatValue: s,
          titleColor: BOSE_COLOR_MAP[s],
          odds: _odds[i],
          tpl: 'Numbers',
          tplSpan: 17,
          list: BOSE[s]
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
  const total = betList.reduce((p, c) => p + c.length, 0)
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
        <Grid
          gridTemplateColumns={`repeat(1, 1fr)`}
          gridGap="10px"
          padding="10px 20px"
        >
          {betOptions.map((item, index) => {
            return (
              <BetLHCCards
                key={index}
                item={item}
                privateState={privateState}
                publicState={publicState}
                sectionIndex={index}
                span={1}
              />
            )
          })}
        </Grid>
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
