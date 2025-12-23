import React, { useEffect, useMemo } from 'react'
import { GameLayout } from '../../../../components/GameLayoutCom'
import BetLHCNumbers from '../../../../components/LiuHeCai/BetLHCNumbers'
import BetLHCTexts from '../../../../components/LiuHeCai/BetLHCTexts'
import BetPanel from '../../../../components/BetPanel'
import Combination from '../../../../components/Combination'
import useGamePrivateState from 'hooks/useGamePrivateState'
import baseEnum from '../../../../baseEnum'
import { BetweenFlex, Flex } from 'components/El'

const introduceOptions = [...baseEnum.lhcIntroduces]

function getOdds(num, odds) {
  if (/^\d{1,2}$/.test(num) && parseInt(num) >= 1 && parseInt(num) <= 49) {
    return odds[0]
  } else if (/(大|小|单|双)/.test(num)) {
    return odds[1]
  } else if (num === '红波') {
    return odds[2]
  } else if (num === '蓝波') {
    return odds[3]
  } else if (num === '绿波') {
    return odds[4]
  } else {
    return 0 
  }
}
function generateBetDetails({
  name,
  full_name,
  betList,
  odds,
  singleBetAmount
}) {
  const numbers = betList.reduce((acc, cur) => acc.concat(cur), []);
  return numbers.map(num => ({
    name: name,
    full_name: full_name,
    content: num,
    odds: getOdds(num, odds),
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
        title: '号码',
        list: Array.from(Array(49)).map((_, i) => ({
          value: String(i + 1).padStart(2, '0'),
          odds: _odds[0]
        }))
      },
      {
        title: '大小单双',
        list: [
          { value: '大', odds: _odds[1] },
          { value: '小', odds: _odds[1] },
          { value: '单', odds: _odds[1] },
          { value: '双', odds: _odds[1] },
          { value: '合大', odds: _odds[1] },
          { value: '合小', odds: _odds[1] },
          { value: '合单', odds: _odds[1] },
          { value: '合双', odds: _odds[1] },
          { value: '总分大', odds: _odds[1] },
          { value: '总分小', odds: _odds[1] },
          { value: '总分单', odds: _odds[1] },
          { value: '总分双', odds: _odds[1] },
          { value: '尾大', odds: _odds[1] },
          { value: '尾小', odds: _odds[1] },
          { value: '尾单', odds: _odds[1] },
          { value: '尾双', odds: _odds[1] }
        ]
      },
      {
        title: '波色',
        list: [
          { value: '红波', odds: _odds[2], fixedColor: '#cf2020' },
          { value: '蓝波', odds: _odds[3], fixedColor: '#5180f6' },
          { value: '绿波', odds: _odds[4], fixedColor: '#24b3a2' }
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
      <Combination
        introduceOptions={introduceOptions}
        privateState={privateState}
        {...props}
      >
        <BetweenFlex
          style={{ gap: '10px', alignItems: 'flex-start' }}
          padding="10px"
        >
          <BetLHCNumbers
            item={betOptions[0]}
            privateState={privateState}
            publicState={publicState}
            sectionIndex={0}
            style={{ flex: '3' }}
          />
          <Flex flex="2" flexDirection="column" style={{ gap: '10px' }}>
            <BetLHCTexts
              item={betOptions[1]}
              privateState={privateState}
              publicState={publicState}
              sectionIndex={1}
            />
            <BetLHCTexts
              item={betOptions[2]}
              privateState={privateState}
              publicState={publicState}
              sectionIndex={2}
              span={3}
            />
          </Flex>
        </BetweenFlex>

        <BetPanel {...props} privateState={privateState} />
      </Combination>
    </GameLayout>
  )
}
