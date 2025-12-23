/**
 *彩票页面的游戏区域
 */

import React from 'react'
import styled from 'styled-components'
import { AroundFlex, ColumnFlex } from '../../Flex'
import FillImg from '../../Img'
import { Cover } from '../../PlatformBadge'
import { ActiveBox } from '../../Box'
import launchGame from 'hoc/launchGame'

import LottoyData from '../../../data/home/lottery.json'

const lottery = {
  lottery1: require('../../../assets/img/home/lottery_1.png'),
  lottery2: require('../../../assets/img/home/lottery_2.png'),
  lottery3: require('../../../assets/img/home/lottery_3.png'),
  lottery4: require('../../../assets/img/home/lottery_4.png'),
  lottery5: require('../../../assets/img/home/lottery_5.png'),
  lottery6: require('../../../assets/img/home/lottery_6.png')
}
const Layout = styled.div`
  width: 111px;
  position: relative;
`

const Item = ({
  tryImgFlag,
  LeftBottomFlag,
  PeopleNumberFlag,
  gameName,
  img,
  title,
  time
}) => (
  <Layout>
    <ActiveBox>
      <FillImg src={lottery[img]} style={{ width: '100%', height: '100%' }} />
      <Cover
        tryImgFlag={tryImgFlag}
        LeftBottomFlag={LeftBottomFlag}
        PeopleNumberFlag={PeopleNumberFlag}
        gameName={gameName}
      />
    </ActiveBox>
  </Layout>
)

const GameLaunchItem = launchGame(Item)

const Box = styled.div`
  width: 30%;
  height: 100%;
`
const Half = styled.div`
  width: 100%;
  height: 50%;
`
const LotteryContent = () => {
  const data = LottoyData.bottom.data
  return (
    <AroundFlex width="96%" m="auto">
      <Box>
        <ColumnFlex>
          <Half>
            <GameLaunchItem
              platform={data[5].platform}
              game={data[5].game}
              {...data[5]}
            />
          </Half>
          <Half>
            <GameLaunchItem
              platform={data[0].platform}
              game={data[0].game}
              {...data[0]}
            />
          </Half>
        </ColumnFlex>
      </Box>
      <Box>
        <ColumnFlex>
          <Half>
            <GameLaunchItem
              platform={data[1].platform}
              game={data[1].game}
              {...data[1]}
            />
          </Half>
          <Half>
            <GameLaunchItem
              platform={data[3].platform}
              game={data[3].game}
              {...data[3]}
            />
          </Half>
        </ColumnFlex>
      </Box>
      <Box>
        <ColumnFlex>
          <Half>
            <GameLaunchItem
              platform={data[2].platform}
              game={data[2].game}
              {...data[2]}
            />
          </Half>
          <Half>
            <GameLaunchItem
              platform={data[4].platform}
              game={data[4].game}
              {...data[4]}
            />
          </Half>
        </ColumnFlex>
      </Box>
    </AroundFlex>
  )
}

export default LotteryContent
