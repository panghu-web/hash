/**
 *棋牌页面的游戏区域
 */

import React from 'react'
import styled from 'styled-components'
import { BetweenFlex } from '../../Flex'
import FillImg from '../../Img'
import { Cover } from '../../PlatformBadge'
import { ActiveBox } from '../../Box'
import launchGame from 'hoc/launchGame'
import ChessData from '../../../data/home/chess.json'

const chessImg = {
  chess7: require('../../../assets/img/home/chess_7.png'),
  chess8: require('../../../assets/img/home/chess_8.png'),
  chess9: require('../../../assets/img/home/chess_9.png')
}
const Layout = styled.div`
  height: 100%;
  width: 96%;
  margin: auto;
`
const Content = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
`
const TopContent = styled.div`
  height: 116px;
  width: 100%;
  position: relative;
`
const BottomContent = styled.div`
  height: 65px;
  width: 100%;
  position: relative;
`
const Left = styled.div`
  width: 48%;
  height: 100%;
`
const Right = styled.div`
  width: 48%;
  height: 100%;
`
const LeftContent = ({ img, LeftBottomFlag, gameName, peopleNum }) => (
  <Content>
    <ActiveBox>
      <FillImg src={chessImg[img]} />
      <Cover
        LeftBottomFlag={LeftBottomFlag}
        gameName={gameName}
        peopleNum={peopleNum}
        style={{ width: '40px', height: '40px' }}
      />
    </ActiveBox>
  </Content>
)

const RightTop = ({ img, LeftBottomFlag, gameName, peopleNum }) => (
  <TopContent>
    <ActiveBox>
      <FillImg src={chessImg[img]} />
      <Cover
        LeftBottomFlag={LeftBottomFlag}
        gameName={gameName}
        peopleNum={peopleNum}
        style={{ width: '40px', height: '40px' }}
      />
    </ActiveBox>
  </TopContent>
)

const RightBottom = ({ img, LeftBottomFlag, gameName, peopleNum }) => (
  <BottomContent>
    <ActiveBox>
      <FillImg src={chessImg[img]} />
      <Cover
        LeftBottomFlag={LeftBottomFlag}
        gameName={gameName}
        peopleNum={peopleNum}
        style={{ width: '40px', height: '40px' }}
      />
    </ActiveBox>
  </BottomContent>
)

const RightContent = ({ data }) => (
  <Content>
    <BetweenFlex flexDirection="column">
      <GameLaunchRigthTop {...data[1]} />
      <GameLaunchRigthBottom {...data[2]} />
    </BetweenFlex>
  </Content>
)

const GameLaunchLeft = launchGame(LeftContent)
const GameLaunchRigthTop = launchGame(RightTop)
const GameLaunchRigthBottom = launchGame(RightBottom)

const ChessContent = () => {
  const data = ChessData.bottom.data
  return (
    <Layout>
      <BetweenFlex>
        <Left>
          <GameLaunchLeft
            game={data[0].game}
            platform={data[0].platform}
            {...data[0]}
          />
        </Left>
        <Right>
          <RightContent data={data} />
        </Right>
      </BetweenFlex>
    </Layout>
  )
}

export default ChessContent
