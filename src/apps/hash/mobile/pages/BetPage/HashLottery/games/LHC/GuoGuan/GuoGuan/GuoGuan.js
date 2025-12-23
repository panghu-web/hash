import React, { useEffect, useMemo } from 'react'
import {
  GameLayout,
  GameBlockLayout
} from '../../../../components/GameLayoutCom'
import BetLHCTexts from '../../../../components/LiuHeCai/BetLHCTexts'
import BetPanel from '../../../../components/BetPanel'
import GameIntroduceModal from '../../../../components/GameIntroduceModal'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { CenterFlex } from 'components/El'

const introduceOptions = [...baseEnum.lhcIntroduces]

function generateBetDetails({
  name,
  full_name,
  betList,
  odds,
  singleBetAmount
}) {
  const oddsMap = {
    '大': odds[0],
    '小': odds[1],
    '单': odds[2],
    '双': odds[3],
    '红波': odds[4],
    '蓝波': odds[5],
    '绿波': odds[6],
  };
  const selected = betList.flat().filter(Boolean);
  if (selected.length === 0) {
    return [];
  }
  const finalOdds = selected.reduce((acc, content) => {
    return acc * (oddsMap[content] || 1);
  }, 1);

  return [
    {
      name,
      full_name,
      content: selected.join(','),
      odds: finalOdds.toFixed(3),
      amount: singleBetAmount
    }
  ];
}

const extraStyleStr = `
  > * {
    grid-column: span 4;
  }
  > :nth-child(1) {
    grid-column: span 3;
  }
  > :nth-child(2) {
    grid-column: span 3;
  }
  > :nth-child(3) {
    grid-column: span 3;
  }
  > :nth-child(4) {
    grid-column: span 3;
  }
`

export default props => {
  const { publicState } = props
  const { formatShowOdds, game = {} } = publicState
  const odds = useMemo(() => game?.odds?.split('|') || [], [game.odds])
  const _odds = useMemo(() => odds?.map(s => formatShowOdds(s)), [
    odds,
    formatShowOdds
  ])
  const betOptions = useMemo(
    () =>
      Array.from(Array(6)).map((_, i) => ({
        title: `正码${i + 1}`,
        list: [
          { value: '大', odds: _odds[0] },
          { value: '小', odds: _odds[1] },
          { value: '单', odds: _odds[2] },
          { value: '双', odds: _odds[3] },
          { value: '红波', odds: _odds[4], fixedColor: '#cf2020' },
          { value: '蓝波', odds: _odds[5], fixedColor: '#5180f6' },
          { value: '绿波', odds: _odds[6], fixedColor: '#24b3a2' }
        ]
      })),
    [_odds]
  )
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true
    // isFilterEmptyGroup: true
  })
  const {
    betList,
    setBetTotal,
    singleBetAmount,
    setBetDetailsList
  } = privateState
  const total = betList.reduce((pre, cur) => pre + cur.length, 0) >= 2 ? 1 : 0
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
      <GameBlockLayout style={{ padding: '10px', gap: '10px' }}>
        {betOptions.map((item, index) => {
          return (
            <BetLHCTexts
              key={index}
              item={item}
              privateState={privateState}
              publicState={publicState}
              sectionIndex={index}
              isSingle={true}
              extraStyleStr={extraStyleStr}
              span={12}
              extra={
                <CenterFlex
                  height="30px"
                  bg="#f6f9fe"
                  borderRadius="8px"
                  fontSize="16px"
                  color="active"
                  fontWeight="600"
                >
                  {item.title}
                </CenterFlex>
              }
            />
          )
        })}
      </GameBlockLayout>

      <BetPanel {...props} privateState={privateState} />
      <GameIntroduceModal
        {...props}
        privateState={privateState}
        introduceOptions={introduceOptions}
      />
    </GameLayout>
  )
}
