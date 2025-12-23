/**
 *
 * 队伍比赛信息组件
 */

import React from 'react'
import styled from 'styled-components'
import { MatchState, Team, Score } from './Box'
import { BetweenFlex, AroundFlex } from './Flex'
import { CommonSpan } from './Text'

const MatchTimeLayout = styled.div`
  width: 55%;
  padding-right: 5px;
  box-sizing: border-box;
`
const MatchScoreLayout = styled.div`
  width: 45%;
  height: 45px;
`

const Imgdata = {
  lng: require('../assets/img/team/lng.png'),
  fpx: require('../assets/img/team/fpx.png'),
  v5: require('../assets/img/team/v5.png'),
  sn: require('../assets/img/team/sn.png'),
  bierbao: require('../assets/img/team/bierbao.png'),
  basai: require('../assets/img/team/basai.png'),
  reci: require('../assets/img/team/reci.png'),
  manlian: require('../assets/img/team/manlian.png')
}

const MatchTime = ({ title1, title2, time1, time2, matchState }) => (
  <MatchTimeLayout>
    <AroundFlex flexDirection="column" height="50px">
      <BetweenFlex height="20px" width="100%">
        <MatchState stateFlag={matchState} />
        {!matchState && <CommonSpan fontSize="0">00:00</CommonSpan>}
        <CommonSpan active fontSize="0">
          {title1}
        </CommonSpan>
      </BetweenFlex>
      <BetweenFlex height="16px" width="100%">
        <CommonSpan fontSize="0">{title2}</CommonSpan>
        <CommonSpan fontSize="0">{time1}</CommonSpan>
        <CommonSpan fontSize="0">{time2}</CommonSpan>
      </BetweenFlex>
    </AroundFlex>
  </MatchTimeLayout>
)
const MatchScore = ({
  team1,
  team1score,
  team2score,
  team2Img,
  team1Img,
  team2
}) => (
  <MatchScoreLayout>
    <BetweenFlex pr="2">
      <Team teamImg={Imgdata[team1Img]} teamName={team1} />
      <Score ScoreNum1={team1score} ScoreNum2={team2score} />
      <Team teamImg={Imgdata[team2Img]} teamName={team2} />
    </BetweenFlex>
  </MatchScoreLayout>
)
const MatchItem = props => (
  <BetweenFlex height="50px">
    <MatchTime {...props.value} />
    <MatchScore {...props.value} />
  </BetweenFlex>
)

export default MatchItem
