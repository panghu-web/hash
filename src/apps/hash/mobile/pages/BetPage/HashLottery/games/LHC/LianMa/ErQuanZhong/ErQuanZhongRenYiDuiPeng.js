import React, { useEffect, useMemo } from 'react'
import {
  GameLayout,
  GameBlockLayout
} from '../../../../components/GameLayoutCom'
import BetLHCNumbers from '../../../../components/LiuHeCai/BetLHCNumbers'
import TopOdds from '../../../../components/LiuHeCai/TopOdds'
import BetPanel from '../../../../components/BetPanel'
import GameIntroduceModal from '../../../../components/GameIntroduceModal'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { CenterFlex } from 'components/El'

const introduceOptions = [...baseEnum.lhcIntroduces]

function calcDuiPeng(groups) {
  // 每组去空、去重
  const sets = groups
    .map(group =>
      Array.from(new Set(group.map(s => s.trim()).filter(s => s !== '')))
    )
    .filter(arr => arr.length > 0)

  if (sets.length < 2) return 0

  let total = 0
  for (let i = 0; i < sets.length - 1; i++) {
    for (let j = i + 1; j < sets.length; j++) {
      total += sets[i].length * sets[j].length
    }
  }
  return total
}

function generateBetDetails(params) {
  const groupA = params.betList[0] || []
  const groupB = params.betList[1] || []
  const result = []
  for (let i = 0; i < groupA.length; i++) {
    for (let j = 0; j < groupB.length; j++) {
      if (groupA[i] === groupB[j]) continue
      result.push({
        name: params.name,
        full_name: params.full_name,
        content: groupA[i] + ',' + groupB[j],
        odds: params?.odds?.join?.('/'),
        amount: params.singleBetAmount
      })
    }
  }
  return result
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
        title: '任意对碰',
        areaTitle: 'A区',
        list: Array.from(Array(49)).map((_, i) => ({
          value: String(i + 1).padStart(2, '0')
        }))
      },
      {
        title: '任意对碰',
        areaTitle: 'B区',
        list: Array.from(Array(49)).map((_, i) => ({
          value: String(i + 1).padStart(2, '0')
        }))
      }
    ],
    []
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
  const total = calcDuiPeng(betList)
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
      <GameBlockLayout style={{ padding: '10px' }}>
        <BetLHCNumbers
          item={betOptions[0]}
          privateState={privateState}
          publicState={publicState}
          sectionIndex={0}
          associatedRadioIndex={1}
          allNumbersMaxCount={10}
          wrapStyle={{
            padding: 0,
            boxShadow: 'none'
          }}
          extra={
            <>
              <TopOdds odds={_odds} />
              <CenterFlex
                height="30px"
                bg="#f6f9fe"
                borderRadius="8px"
                fontSize="16px"
                color="active"
                fontWeight="600"
                margin="10px 0"
              >
                {betOptions[0]?.areaTitle}
              </CenterFlex>
            </>
          }
        />
        <BetLHCNumbers
          item={betOptions[1]}
          privateState={privateState}
          publicState={publicState}
          sectionIndex={1}
          associatedRadioIndex={0}
          allNumbersMaxCount={10}
          wrapStyle={{
            padding: 0,
            boxShadow: 'none'
          }}
          extra={
            <CenterFlex
              height="30px"
              bg="#f6f9fe"
              borderRadius="8px"
              fontSize="16px"
              color="active"
              fontWeight="600"
              margin="10px 0"
            >
              {betOptions[1]?.areaTitle}
            </CenterFlex>
          }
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
