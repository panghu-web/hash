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

const introduceOptions = [...baseEnum.lhcIntroduces]

const OPTIONS = ['单', '双', '大', '小'].reduce(
  (pre, cur) => [...pre, ...Array.from(Array(8)).map((s, i) => `${cur}${i}`)],
  []
)

function generateBetDetails({
  name,
  full_name,
  betList,
  odds,
  singleBetAmount
}) {
  const oddsMap = {}
  for (let i = 0; i <= 7; i++) {
    oddsMap[`单${i}`] = odds[i]
  }
  for (let i = 0; i <= 7; i++) {
    oddsMap[`双${i}`] = odds[8 + i]
  }
  for (let i = 0; i <= 7; i++) {
    oddsMap[`大${i}`] = odds[16 + i]
  }
  for (let i = 0; i <= 7; i++) {
    oddsMap[`小${i}`] = odds[24 + i]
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
        title: '生肖总肖',
        list: OPTIONS.map((s, i) => ({
          value: s,
          odds: _odds[i]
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
  const total = betList.reduce((pre, cur) => pre + cur.length, 0)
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
        <BetLHCTexts
          item={betOptions[0]}
          privateState={privateState}
          publicState={publicState}
          sectionIndex={0}
          span={4}
        />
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
