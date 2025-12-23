/**
 * 这里是棋牌组件
 */

import React from 'react'
import style from 'styled-components'
import { ShuSwiper } from '../../Swiper'
import CenterFlex, { BetweenFlex, StartFlex, AroundFlex } from '../../Flex'
import { FeatureTitle } from '../../Box'
import FillImg from '../../Img'
import { CommonSpan } from '../../Text'
import Icon from '../../IconFont'
import ChessData from '../../../data/home/chess.json'
import launchGame from 'hoc/launchGame'

const chessImg = {
  chess1: require('../../../assets/img/home/chess_1.png'),
  chess2: require('../../../assets/img/home/chess_2.png'),
  chess3: require('../../../assets/img/home/chess_3.png'),
  chess4: require('../../../assets/img/home/chess_4.png'),
  chess5: require('../../../assets/img/home/chess_5.png'),
  chess6: require('../../../assets/img/home/chess_6.png')
}

const Layout = style.div`
  width:90%;
`
const TitleLayout = style.div`
  white-space: nowrap;
  margin: 0 5px;
`
const ImgContent = style.div`
  width:35px;
  margin-right:4px;
`

const Game = ({ img, title, peopleNum }) => (
  <CenterFlex>
    <ImgContent>
      <FillImg src={chessImg[img]} />
    </ImgContent>
    <StartFlex flexDirection="column" width="55px">
      <CommonSpan mt="1" fontSize="0">
        {title}
      </CommonSpan>
      <div style={{ marginBottom: '2px' }}>
        <Icon className="icon-renshu" active style={{ fontSize: '10px' }} />
        <CommonSpan fontSize="0">{peopleNum}</CommonSpan>
      </div>
    </StartFlex>
  </CenterFlex>
)
const C = style.div`
  width:30%
`

const GoGameItem = launchGame(Game, null, C)

const Item = ({ value }) => (
  <BetweenFlex>
    <BetweenFlex>
      <AroundFlex width="100%" ml="-5">
        {value.map((s, i) => {
          return <GoGameItem key={i} width="30%" {...s} />
        })}
      </AroundFlex>
    </BetweenFlex>
  </BetweenFlex>
)

const Content = ({ data }) => {
  return (
    <Layout>
      <ShuSwiper data={data} Item={Item} />
    </Layout>
  )
}

const Title = () => (
  <TitleLayout>
    <FeatureTitle font1={'热门'} font2={'游戏'} />
  </TitleLayout>
)
const Live = () => (
  <BetweenFlex>
    <Title width="20%" />
    <Content width="80%" data={ChessData.top.data} />
  </BetweenFlex>
)

export default Live
