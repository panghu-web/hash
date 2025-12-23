import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetLHCCards from '../../../../components/LiuHeCai/BetLHCCards'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { JIA_QIN, YE_SHOU } from 'enum/MarkSix'
import { Grid } from 'components/El'

const introduceOptions = [...baseEnum.lhcIntroduces]

function generateBetDetails({
  name,
  full_name,
  betList,
  odds,
  singleBetAmount
}) {
  const oddsMap = {
    '家禽': odds[0],
    '野兽': odds[1]
  };
  const numbers = Array.isArray(betList[0]) ? betList[0] : betList;
  return numbers.map(item => ({
    name,
    full_name,
    content: item,
    odds: oddsMap[item] || 0,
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
        title: '五行家野家野',
        list: [
          {
            title: '家禽',
            value: '家禽',
            formatValue: '家禽',
            odds: _odds[0],
            tpl: 'SHENGXIAOTEXT',
            tplSpan: 6,
            list: JIA_QIN
          },
          {
            title: '野兽',
            value: '野兽',
            formatValue: '野兽',
            odds: _odds[1],
            tpl: 'SHENGXIAOTEXT',
            tplSpan: 6,
            list: YE_SHOU
          }
        ]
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
                span={2}
              />
            )
          })}
        </Grid>
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
