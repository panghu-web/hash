/**
 *体育页面的游戏区域
 */

import React from 'react'
import styled from 'styled-components'
import { ColumnFlex, AroundFlex } from '../../Flex'
import { ActiveBox } from '../../Box'
import FillImg from '../../Img'
import { Cover } from '../../PlatformBadge'
import SportData from '../../../data/home/sport.json'
import launchGame from 'hoc/launchGame'

const sportImg = {
  sport1: require('../../../assets/img/home/sport_1.png'),
  sport2: require('../../../assets/img/home/sport_2.png'),
  sport3: require('../../../assets/img/home/sport_3.png'),
  sport4: require('../../../assets/img/home/sport_4.png'),
  sport5: require('../../../assets/img/home/sport_5.png'),
  sport6: require('../../../assets/img/home/sport_6.png')
}

const Layout = styled.div`
  width: 100%;
  height: 100%;
`
const Item = ({ gameName, img }) => (
  <Layout>
    <ActiveBox>
      <FillImg src={sportImg[img]} />
      <Cover
        tryImgFlag={false}
        LeftBottomFlag={false}
        gameName={gameName}
        PeopleNumberFlag={false}
      />
    </ActiveBox>
  </Layout>
)

const Box = styled.div`
  width: 30%;
  height: 100%;
`
const Half = styled.div`
  width: 100%;
  height: 47%;
`

const GameLaunchItem = launchGame(Item)

const SportContent = () => {
  const data = SportData.bottom.data
  return (
    <AroundFlex>
      <Box>
        <GameLaunchItem
          platform={data[0].platform}
          game={data[0].game}
          {...data[0]}
        />
      </Box>
      <Box>
        <ColumnFlex>
          <Half style={{ marginBottom: '10px' }}>
            <GameLaunchItem
              platform={data[4].platform}
              game={data[4].game}
              {...data[4]}
            />
          </Half>
          <Half>
            <GameLaunchItem
              platform={data[2].platform}
              game={data[2].game}
              {...data[2]}
            />
          </Half>
        </ColumnFlex>
      </Box>
      <Box>
        <ColumnFlex>
          <Half style={{ marginBottom: '10px' }}>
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
    </AroundFlex>
  )
}
export default SportContent
