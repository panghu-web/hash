/**
 *真人页面的游戏区域
 */

import React from 'react'
import styled from 'styled-components'
import { Link } from '@reach/router'
import { AroundFlex } from '../../Flex'
import { Cover } from '../../PlatformBadge'
import FillImg from '../../Img'
import { ActiveBox } from '../../Box'
import launchGame from 'hoc/launchGame'
import Livedata from '../../../data/home/live.json'

const liveImg = {
  AG: require('../../../assets/img/live/AG.png'),
  BBN: require('../../../assets/img/live/BBIN.png'),
  BG: require('../../../assets/img/live/BG.png'),
  OGP: require('../../../assets/img/live/OG.png'),
  GD: require('../../../assets/img/live/GD.png'),
  tryImg: require('../../../assets/img/home/shiwan.png')
}

const Layout = styled.div`
  width: 96%;
  margin: auto;
  height: 190px;
`
const All = styled(AroundFlex)`
  width: 100%;
  height: 100%;
  margin-top: 8px;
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
  gameName,
  img,
  tryImgFlag,
  LeftBottomFlag,
  PeopleNumberFlag,
  platform,
  peopleNum
}) => (
  <ActiveBox>
    <FillImg src={liveImg[img]} />
    <Cover
      platform={platform}
      tryImgFlag={tryImgFlag}
      LeftBottomFlag={LeftBottomFlag}
      PeopleNumberFlag={PeopleNumberFlag}
      peopleNum={peopleNum}
      gameName={gameName}
    />
  </ActiveBox>
)

const FirstGame = launchGame(Item)
const SecondGame = launchGame(Item)
const ThirdGame = launchGame(Item)
const FourGame = launchGame(Item)
const FiveGame = Item

const RightContent = ({ data }) => (
  <AroundFlex width="100%" flexDirection="column">
    <AroundFlex height="48%" style={{ width: '100%', marginBottom: '10px' }}>
      <div style={{ width: '48%', height: '100%' }}>
        <SecondGame
          platform={data[1].platform}
          game={data[1].game}
          {...data[1]}
        />
      </div>
      <div style={{ width: '48%', height: '100%' }}>
        <ThirdGame
          platform={data[2].platform}
          game={data[2].game}
          {...data[2]}
        />
      </div>
    </AroundFlex>
    <AroundFlex height="48%" width="100%">
      <div style={{ width: '60%', height: '100%' }}>
        <FourGame
          platform={data[3].platform}
          game={data[3].game}
          {...data[3]}
        />
      </div>
      <div style={{ width: '35%', height: '100%' }}>
        <Link to="/classify">
          <FiveGame
            platform={data[4].platform}
            game={data[4].game}
            {...data[4]}
          />
        </Link>
      </div>
    </AroundFlex>
  </AroundFlex>
)
const Games = ({ data }) => (
  <All>
    <Left>
      <FirstGame platform={'AG'} game={'0'} {...data[0]} />
    </Left>
    <Right>
      <RightContent data={data} />
    </Right>
  </All>
)

const LiveContent = () => {
  const data = Livedata.bottom.data
  return (
    <Layout>
      <Games data={data} />
    </Layout>
  )
}

export default LiveContent
