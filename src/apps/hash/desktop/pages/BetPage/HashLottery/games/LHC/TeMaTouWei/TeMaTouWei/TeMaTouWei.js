import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetLHCTexts from '../../../../components/LiuHeCai/BetLHCTexts'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { BetweenFlex, CenterFlex, Grid } from 'components/El'

const introduceOptions = [...baseEnum.lhcIntroduces]

function generateBetDetails({
  name,
  full_name,
  betList,
  odds,
  singleBetAmount
}) {
  const [touList, weiList] = betList;
  const touDetails = touList.map(item => ({
    name,
    full_name,
    content: item + '头',
    odds: odds[0],
    amount: singleBetAmount
  }));
  const weiDetails = weiList.map(item => ({
    name,
    full_name,
    content: item + '尾',
    odds: odds[1],
    amount: singleBetAmount
  }));
  return [...touDetails, ...weiDetails];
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
        title: `头数`,
        list: [
          { value: '0', formatValue: '0头', odds: _odds[0] },
          { value: '1', formatValue: '1头', odds: _odds[0] },
          { value: '2', formatValue: '2头', odds: _odds[0] },
          { value: '3', formatValue: '3头', odds: _odds[0] },
          { value: '4', formatValue: '4头', odds: _odds[0] }
        ]
      },
      {
        title: `尾数`,
        list: [
          { value: '0', formatValue: '0尾', odds: _odds[1] },
          { value: '1', formatValue: '1尾', odds: _odds[1] },
          { value: '2', formatValue: '2尾', odds: _odds[1] },
          { value: '3', formatValue: '3尾', odds: _odds[1] },
          { value: '4', formatValue: '4尾', odds: _odds[1] },
          { value: '5', formatValue: '5尾', odds: _odds[1] },
          { value: '6', formatValue: '6尾', odds: _odds[1] },
          { value: '7', formatValue: '7尾', odds: _odds[1] },
          { value: '8', formatValue: '8尾', odds: _odds[1] },
          { value: '9', formatValue: '9尾', odds: _odds[1] }
        ]
      }
    ],
    [_odds]
  )
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true,
    delimiter: '|'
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
              <BetweenFlex
                height="auto"
                key={index}
                style={{ gap: '10px', alignItems: 'flex-start' }}
              >
                <CenterFlex
                  width="100px"
                  bg="#f6f9fe"
                  borderRadius="8px"
                  fontSize="16px"
                  color="active"
                  fontWeight="600"
                  height="56px"
                >
                  {item.title}
                </CenterFlex>

                <BetLHCTexts
                  key={index}
                  item={item}
                  privateState={privateState}
                  publicState={publicState}
                  sectionIndex={index}
                  span={7}
                />
              </BetweenFlex>
            )
          })}
        </Grid>
        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
