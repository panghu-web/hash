import React, { useEffect, useMemo } from 'react'
import {
  GameLayout,
  GameBlockLayout
} from '../../../../components/GameLayoutCom'
import BetLHCConfrontationNumbers from '../../../../components/LiuHeCai/BetLHCConfrontationNumbers'
import TopOdds from '../../../../components/LiuHeCai/TopOdds'
import BetPanel from '../../../../components/BetPanel'
import GameIntroduceModal from '../../../../components/GameIntroduceModal'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { SHENGXIAO_NUMS_LIST, WEISHU_NUMS_LIST } from 'enum/MarkSix'
import { CenterFlex } from 'components/El'

const introduceOptions = [...baseEnum.lhcIntroduces]

function intersectionSize(setA, setB) {
  let count = 0
  for (const val of setA) {
    if (setB.has(val)) count++
  }
  return count
}

function calcShengWeiDuiPeng(groups) {
  if (!Array.isArray(groups) || groups.length < 2) return 0
  const sets = groups.map(groupStrArr => {
    if (!groupStrArr || !groupStrArr[0]) return new Set()
    const numArr = groupStrArr[0]
      .split(',')
      .map(s => s.trim())
      .filter(s => s !== '')
    return new Set(numArr)
  })
  const validSets = sets.filter(set => set.size > 0)
  if (validSets.length < 2) return 0
  let total = 0
  for (let i = 0; i < validSets.length - 1; i++) {
    for (let j = i + 1; j < validSets.length; j++) {
      const setA = validSets[i]
      const setB = validSets[j]
      const interSize = intersectionSize(setA, setB)
      const part = setA.size * setB.size - interSize
      total += part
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
        title: '生肖对碰',
        list: SHENGXIAO_NUMS_LIST.map((s, i) => ({
          value: s.nums?.join(','),
          extra: s
        }))
      },
      {
        title: '尾数对碰',
        list: WEISHU_NUMS_LIST.map((s, i) => ({
          value: s.nums?.join(','),
          extra: s
        }))
      }
    ],
    []
  )
  const privateState = useGamePrivateState({
    publicState,
    betOptions,
    isSumValue: true,
    sumValuedelimiter: '|',
    delimiter: '|'
  })
  const {
    betList,
    setBetTotal,
    singleBetAmount,
    setBetDetailsList
  } = privateState
  const total = calcShengWeiDuiPeng(betList)
  useEffect(() => {
    setBetTotal(total)
  }, [total, setBetTotal])

  useEffect(() => {
    setBetDetailsList(
      generateBetDetails({
        name: game?.name,
        full_name: game?.full_name,
        betList: [
          betList?.[0]?.[0]?.split?.(','),
          betList?.[1]?.[0]?.split?.(',')
        ],
        odds: _odds,
        singleBetAmount
      })
    )
  }, [setBetDetailsList, singleBetAmount, _odds, betList, game.name, game.full_name])
  
  return (
    <GameLayout style={{ gap: '10px' }}>
      <GameBlockLayout style={{ padding:'10px'  }}>
        <BetLHCConfrontationNumbers
          item={betOptions[0]}
          privateState={privateState}
          publicState={publicState}
          sectionIndex={0}
          isSingle={true}
          wrapStyle={{
            padding: 0,
            boxShadow: 'none'
          }}
          extra={<TopOdds odds={_odds} />}
        />
        <BetLHCConfrontationNumbers
          item={betOptions[1]}
          privateState={privateState}
          publicState={publicState}
          sectionIndex={1}
          isSingle={true}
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
              margin='10px 0'
            >
              对碰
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
