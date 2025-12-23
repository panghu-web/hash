/**
 *热门页面的游戏区域
 */

import React, { useEffect, useContext } from 'react'
import styled from 'styled-components'
import { StartFlex, AroundFlex, BetweenFlex, ColumnFlex } from '../../Flex'
import FillImg from '../../Img'
import { Cover } from '../../PlatformBadge'
import { ActiveBox } from '../../Box'
import { CommonSpan } from '../../Text'
import { link } from 'utils'
import launchGame from 'hoc/launchGame'
import { getCollectionList } from 'slices/collection'
import { useDispatch, useSelector } from 'react-redux'
import HotData from '../../../data/home/hot.json'
import AuthContext from 'helpers/AuthContext'

const hotImg = {
  hot1: require('../../../assets/img/home/hot_1.png'),
  hot2: require('../../../assets/img/home/hot_2.png'),
  hot3: require('../../../assets/img/home/hot_3.png'),
  hot4: require('../../../assets/img/home/hot_4.png')
}

const LeftLayout = styled.div`
  width: 37%;
  height: 100%;
`
const CentreLayout = styled.div`
  width: 29%;
  height: 100%;
`
const RightLayout = styled.div`
  height: 48%;
`
const LeftContent = ({ img, peopleNum, platform, gameName }) => (
  <ActiveBox>
    <FillImg src={hotImg[img]} />
    <Cover platform={platform} gameName={gameName} peopleNum={peopleNum} />
  </ActiveBox>
)

const CentreContent = ({ img, peopleNum, platform, gameName }) => (
  <ActiveBox>
    <FillImg src={hotImg[img]} />
    <Cover platform={platform} gameName={gameName} peopleNum={peopleNum} />
  </ActiveBox>
)

const RightTop = ({ img, peopleNum, platform, gameName }) => (
  <ActiveBox>
    <FillImg src={hotImg[img]} />
    <Cover platform={platform} gameName={gameName} peopleNum={peopleNum} />
  </ActiveBox>
)

const RightBottom = ({ img, peopleNum, platform, gameName, tryImgFlag }) => (
  <ActiveBox>
    <FillImg src={hotImg[img]} />
    <Cover
      platform={platform}
      gameName={gameName}
      peopleNum={peopleNum}
      tryImgFlag={tryImgFlag}
    />
  </ActiveBox>
)
const GameLaunchLeft = launchGame(LeftContent)
const GameLaunchCentre = launchGame(CentreContent)
const GameLaunchRightTop = launchGame(RightTop)
const GameLaunchRightBottom = launchGame(RightBottom)

const Left = ({ data }) => (
  <LeftLayout>
    <GameLaunchLeft game={data.game} platform={data.platform} {...data} />
  </LeftLayout>
)

const Centre = ({ data }) => (
  <CentreLayout>
    <GameLaunchCentre game={data.game} platform={data.platform} {...data} />
  </CentreLayout>
)
const Right = ({ data }) => {
  return (
    <BetweenFlex width="29%" flexDirection="column">
      <RightLayout>
        <GameLaunchRightTop
          game={data[2].game}
          platform={data[2].platform}
          {...data[2]}
        />
      </RightLayout>
      <RightLayout>
        <GameLaunchRightBottom
          game={data[3].game}
          platform={data[3].platform}
          {...data[3]}
        />
      </RightLayout>
    </BetweenFlex>
  )
}

const Box = styled.div`
  width: 96%;
  margin: 0 auto;
`
const CollectCenter = styled(StartFlex)`
  width: 100%;
  height: auto;
  flex-wrap: wrap;
  background-color: rgba(13, 13, 13, 0.3);
`
const CollectItem = styled(ColumnFlex)`
  width: 25%;
  margin-bottom: 10px;
  text-align: center;
`
const ImgBox = styled.div`
  width: 50px;
  height: 50px;
`
const TextBox = styled.div`
  margin-top: 5px;
`
const Div = styled.div``
const GoGameItem = launchGame(Div)
const HotContent = () => {
  let status = window.localStorage.getItem('Model') || '1'
  const { validUser } = useContext(AuthContext)
  const { data } = useSelector(state => state.collection)
  const dispatch = useDispatch()
  useEffect(() => {
    validUser && dispatch(getCollectionList()).catch(console.warn)
  }, [dispatch, validUser])
  const arrList = data.length > 8 ? data.slice(0, 8) : data
  return status === '1' ? (
    <AroundFlex width="96%" m="auto">
      <Left data={HotData.bottom.data[0]} />
      <Centre data={HotData.bottom.data[1]} />
      <Right data={HotData.bottom.data} />
    </AroundFlex>
  ) : (
    <Box>
      <CollectCenter>
        {arrList.map((item, index) => (
          <CollectItem key={index}>
            <GoGameItem {...item} game={item.h5_code}>
              <ImgBox style={{ margin: '0 auto' }}>
                <FillImg src={link(item.img)} />
              </ImgBox>
              <TextBox>
                <CommonSpan color="#e4e4e4">{item.name}</CommonSpan>
              </TextBox>
            </GoGameItem>
          </CollectItem>
        ))}
      </CollectCenter>
    </Box>
  )
}

export default HotContent
