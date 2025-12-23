/**
 * 电子游戏历史记录
 */
import React from 'react'
import styled from 'styled-components'
import { FeatureTitle } from '../../Box'

import { StartFlex, AroundFlex } from '../../Flex'
import { CommonSpan } from '../../Text'
import launchGame from 'hoc/launchGame'
import { link } from 'utils'

const GameHistoryLayout = styled.div`
  width: 100%;
  height: 68px;
  position: fixed;
  background-color: rgba(20, 30, 57, 1);
  top: 84px;
  box-sizing: border-box;
  border-bottom: 1px solid ${props => props.theme.colors.golds[3]};
`

const slotImg = {
  history1: require('../../../assets/img/classify/history1.png'),
  history2: require('../../../assets/img/classify/history2.png'),
  history3: require('../../../assets/img/classify/history3.png'),
  history4: require('../../../assets/img/classify/history4.png'),
  history5: require('../../../assets/img/classify/history5.png')
}

const hotSuggest = [
  {
    name: '后裔射日',
    img: slotImg.history1,
    platform: 'MGSlot',
    game: '1345'
  },
  {
    name: '众神时代',
    img: slotImg.history2,
    platform: 'PG',
    game: 'legend-of-hou-yi'
  },
  { name: '牛牛对战', img: slotImg.history3, platform: 'PT', game: 'ashadv' },
  {
    name: '小熊猫',
    img: slotImg.history4,
    platform: 'YOPLAY',
    game: 'YP839'
  },
  { name: '城堡血', img: slotImg.history5, platform: 'XIN', game: '139' }
]

const HotItem = ({ name, img }) => {
  return (
    <AroundFlex flexDirection="column">
      <img style={{ width: '35px', height: '35px' }} alt="" src={img} />
      <CommonSpan fontSize="0">{name}</CommonSpan>
    </AroundFlex>
  )
}

const HistoryItem = ({ name, img }) => {
  return (
    <AroundFlex flexDirection="column">
      <img style={{ width: '35px', height: '35px' }} alt="" src={link(img)} />
      <CommonSpan fontSize="0">{name}</CommonSpan>
    </AroundFlex>
  )
}

const D = styled.div`
  width: 20%;
`
const HotGoGame = launchGame(HotItem, null, D)
const HistoryGoGame = launchGame(HistoryItem, null, D)

const HotSuggest = () => (
  <GameHistoryLayout>
    <StartFlex>
      <FeatureTitle font1={'热门'} font2={'推荐'} style={{ width: '14%' }} />
      <StartFlex width="86%">
        {hotSuggest.map((s, i) => (
          <HotGoGame key={i} {...s} />
        ))}
      </StartFlex>
    </StartFlex>
  </GameHistoryLayout>
)

const GameHistory = ({ history }) => (
  <GameHistoryLayout>
    <StartFlex>
      <FeatureTitle font1={'历史'} font2={'记录'} style={{ width: '14%' }} />
      <StartFlex width="86%">
        {history.data.splice(0, 5).map((s, i) => (
          <HistoryGoGame key={i} {...s} />
        ))}
      </StartFlex>
    </StartFlex>
  </GameHistoryLayout>
)

const SlotHistory = () => {
  const history = JSON.parse(localStorage.getItem('gameHistory'))
  return <>{history ? <GameHistory history={history} /> : <HotSuggest />}</>
}

export default SlotHistory
