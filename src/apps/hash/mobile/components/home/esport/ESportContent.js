/**
 *电子竞技页面的游戏区域
 */

import React from 'react'
import styled from 'styled-components'
import { AroundFlex } from '../../Flex'
import { Cover } from '../../PlatformBadge'
import FillImg from '../../Img'
import { ActiveBox } from '../../Box'
import EsportData from '../../../data/home/esport.json'
import launchGame from 'hoc/launchGame'

const esportImg = {
  esport1: require('../../../assets/img/home/esport_1.png'),
  esport2: require('../../../assets/img/home/esport_2.png'),
  esport3: require('../../../assets/img/home/esport_3.png')
}

const Layout = styled.div`
  width: 100%;
  height: 100%;
`
const Box = styled.div`
  width: 48%;
  height: 100%;
`
const Item = ({ img, tryImgFlag, LeftBottomFlag, gameName, peopleNum }) => (
  <Layout>
    <ActiveBox>
      <FillImg src={esportImg[img]} />
      <Cover
        tryImgFlag={tryImgFlag}
        LeftBottomFlag={LeftBottomFlag}
        gameName={gameName}
        peopleNum={peopleNum}
        leftTopBoxStyle={{ paddingTop: '12px', paddingLeft: '20px' }}
      />
    </ActiveBox>
  </Layout>
)

const GoGame = launchGame(Item)

const ESportContent = () => {
  const data = EsportData.bottom.data
  return (
    <AroundFlex width="100%">
      {data.map((s, i) => (
        <Box key={i}>
          <GoGame platform={s.platform} game={s.game} {...s} />
        </Box>
      ))}
    </AroundFlex>
  )
}

export default ESportContent
