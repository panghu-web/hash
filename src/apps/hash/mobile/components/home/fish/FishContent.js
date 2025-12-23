/**
 *捕鱼页面的游戏区域
 */

import React from 'react'
import styled from 'styled-components'
import { BetweenFlex } from '../../Flex'
import FillImg from '../../Img'
import { Cover } from '../../PlatformBadge'
import { ActiveBox } from '../../Box'
import launchGame from 'hoc/launchGame'
import FishData from '../../../data/home/fish.json'

const fishImg = {
  fish1: require('../../../assets/img/home/fish_1.png'),
  fish2: require('../../../assets/img/home/fish_2.png'),
  fish3: require('../../../assets/img/home/fish_3.png'),
  fish4: require('../../../assets/img/home/fish_4.png')
}

const Layout = styled.div`
  width: 96%;
  height: 100%;
  margin: 0 auto;
`
const LeftLayout = styled.div`
  width: 100%;
  height: 100%;
`
const ItemLayout = styled.div`
  width: ${props => props.width || '100%'};
  height: ${props => props.height || '100%'};
`
const Left = styled.div`
  width: 30%;
  height: 100%;
`
const Right = styled.div`
  width: 65%;
  height: 100%;
`

const Item = ({
  width,
  height,
  tryImgFlag,
  gameName,
  img,
  LeftBottomFlag,
  PeopleNumberFlag
}) => (
  <ItemLayout width={width} height={height} tryImgFlag={tryImgFlag}>
    <ActiveBox>
      <FillImg src={fishImg[img]} />
      <Cover
        tryImgFlag={tryImgFlag}
        LeftBottomFlag={LeftBottomFlag}
        PeopleNumberFlag={PeopleNumberFlag}
        gameName={gameName}
      />
    </ActiveBox>
  </ItemLayout>
)

const LeftContent = ({ data }) => (
  <LeftLayout>
    <FirstGame platform={data[0].platform} game={data[0].game} {...data[0]} />
  </LeftLayout>
)
const RightContent = ({ data }) => (
  <BetweenFlex width="100%" flexDirection="column">
    <SecondGame platform={data[1].platform} game={data[1].game} {...data[1]} />
    <BetweenFlex height="91px">
      <ThreeGame
        platform={data[2].platform}
        game={data[2].game}
        gameParams={data[2].gameParams}
        {...data[2]}
      />
      <FourGame
        platform={data[3].platform}
        game={data[3].game}
        gameParams={data[2].gameParams}
        {...data[3]}
      />
    </BetweenFlex>
  </BetweenFlex>
)

const FirstGame = launchGame(Item)
const SecondGame = launchGame(Item)
const ThreeGame = launchGame(Item)
const FourGame = launchGame(Item)

const FishContent = () => {
  const data = FishData.bottom.data
  return (
    <Layout>
      <BetweenFlex width="100%">
        <Left>
          <LeftContent data={data} />
        </Left>
        <Right>
          <RightContent data={data} />
        </Right>
      </BetweenFlex>
    </Layout>
  )
}

export default FishContent
