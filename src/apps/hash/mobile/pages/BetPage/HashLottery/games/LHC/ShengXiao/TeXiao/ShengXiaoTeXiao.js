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

function generateBetDetails({
  name,
  full_name,
  betList,
  odds,
  singleBetAmount
}) {
  const numbers = Array.isArray(betList[0]) ? betList[0] : betList
  return numbers.map(item => {
    const isCurrentYear = item === CURRENT_SHENGXIAO
    return {
      name,
      full_name,
      content: item,
      odds: isCurrentYear ? odds[1] : odds[0],
      amount: singleBetAmount
    }
  })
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
        title: '生肖特肖',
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
    <GameLayout style={{ gap: '10px' }}>
      <BetLHCConfrontationNumbers
        item={betOptions[0]}
        privateState={privateState}
        publicState={publicState}
        sectionIndex={0}
        extra={
          <StartFlex>
            <StartFlex width="auto" style={{ gap: '10px' }}>
              <TopOdds odds={[_odds[0]]} width="auto" />
              <TopOdds
                extraText={CURRENT_SHENGXIAO}
                odds={[_odds[1]]}
                width="auto"
              />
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
