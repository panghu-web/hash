import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetLHCConfrontationNumbers from '../../../../components/LiuHeCai/BetLHCConfrontationNumbers'
import TopOdds from '../../../../components/LiuHeCai/TopOdds'
import BetPanel from '../../../../components/BetPanel'
import GameIntroduceModal from '../../../../components/GameIntroduceModal'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { SHENGXIAO_NUMS_LIST } from 'enum/MarkSix'
import { StartFlex } from 'components/El'

const introduceOptions = [...baseEnum.lhcIntroduces]

function combination(n, m) {
  if (n < m) return 0
  let res = 1
  for (let i = 0; i < m; i++) {
    res *= n - i
  }
  for (let i = 1; i <= m; i++) {
    res /= i
  }
  return res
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
        title: '生肖六肖',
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
  const { betList, setBetTotal } = privateState
  const total = combination(
    betList.reduce((p, c) => p + c.length, 0),
    6
  )
  useEffect(() => {
    setBetTotal(total)
  }, [total, setBetTotal])
  
  return (
    <GameLayout style={{ gap: '10px' }}>
      <BetLHCConfrontationNumbers
        item={betOptions[0]}
        privateState={privateState}
        publicState={publicState}
        sectionIndex={0}
        maxNumbers={6}
        showShengXiaoGroup={true}
        extra={
          <StartFlex>
            <StartFlex width="auto" style={{ gap: '10px' }}>
              <TopOdds odds={_odds} width="auto" />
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
