/**
 *电子游戏页面的游戏区域
 */

import React from 'react'
import styled from 'styled-components'
import { Link } from '@reach/router'
import { BetweenFlex, AroundFlex } from '../../Flex'
import { Cover } from '../../PlatformBadge'
import FillImg from '../../Img'
import Button from '../../Button'
import { ActiveBox } from '../../Box'
import launchGame from 'hoc/launchGame'
import Slotdata from '../../../data/home/slot.json'

const slotImg = {
  slot1: require('../../../assets/img/home/slot_1.png'),
  slot2: require('../../../assets/img/home/slot_2.png'),
  slot3: require('../../../assets/img/home/slot_3.png'),
  slot4: require('../../../assets/img/home/slot_4.png'),
  slot5: require('../../../assets/img/home/slot_5.png')
}

const Layout = styled.div`
  width: 96%;
  margin: auto;
  height: 100%;
`
const SearchLayout = styled(Link)`
  display: block;
  width: 100%;
  height: 32px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid ${props => props.theme.colors.golds[4]};
`
const SearchInput = styled.input.attrs({
  placeholder: '请输入游戏名称',
  type: 'text'
})`
  width: 80%;
  height: 30px;
  background: none;
  border: none;
  padding-left: 10px;
  box-sizing: border-box;
  color: ${props => props.theme.colors.golds[4]};
  &::placeholder {
    color: ${props => props.theme.colors.golds[4]};
  }
`
const SearchButton = styled(Button)`
  width: 20%;
  height: 100%;
  border: none;
  border-radius: 0;
`
const ItemLayout = styled.div`
  height: ${props => props.height || '71px'};
  width: ${props => props.width};
`
const Left = styled.div`
  width: 30%;
  height: 100%;
`
const Right = styled.div`
  width: 65%;
  height: 100%;
`
const Search = () => {
  return (
    <SearchLayout to="/classify?searchFlag=true">
      <SearchInput onChange={() => {}} />
      <SearchButton variant="primary">搜索</SearchButton>
    </SearchLayout>
  )
}

const Item = ({
  width,
  height,
  gameName,
  img,
  tryImgFlag,
  LeftBottomFlag,
  PeopleNumberFlag
}) => (
  <ItemLayout width={'100%'} height={height}>
    <ActiveBox>
      <FillImg src={slotImg[img]} />
      <Cover
        tryImgFlag={tryImgFlag}
        LeftBottomFlag={LeftBottomFlag}
        PeopleNumberFlag={PeopleNumberFlag}
        gameName={gameName}
      />
    </ActiveBox>
  </ItemLayout>
)

const FirstGame = launchGame(Item)
const SecondGame = launchGame(Item)
const ThirdGame = Item
const FourGame = Item
const FiveGame = Item

const RightContent = ({ data }) => {
  return (
    <AroundFlex width="100%" flexDirection="column">
      <AroundFlex height="71px">
        <SecondGame
          platform={data[1].platform}
          game={data[1].game}
          {...data[1]}
        />
        <Link to={`/classify?activeIndex=3&platform=MGSlot`}>
          <ThirdGame
            platform={data[2].platform}
            game={data[2].game}
            {...data[2]}
          />
        </Link>
      </AroundFlex>
      <AroundFlex height="71px">
        <Link to={`/classify?activeIndex=3&platform=PT`}>
          <FourGame
            platform={data[3].platform}
            game={data[3].game}
            {...data[3]}
          />
        </Link>
        <Link to={`/classify?activeIndex=3&platform=MGSlot`}>
          <FiveGame
            platform={data[4].platform}
            game={data[4].game}
            {...data[4]}
          />
        </Link>
      </AroundFlex>
    </AroundFlex>
  )
}

const Games = ({ data }) => (
  <BetweenFlex mt="2" height="150px" width="100%">
    <Left>
      <FirstGame {...data[0]} />
    </Left>
    <Right>
      <RightContent data={data} />
    </Right>
  </BetweenFlex>
)

const SlotContent = () => {
  const data = Slotdata.bottom.data
  return (
    <Layout>
      <Search />
      <Games data={data} />
    </Layout>
  )
}

export default SlotContent
