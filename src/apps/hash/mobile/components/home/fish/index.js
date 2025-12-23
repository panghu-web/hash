/**
 * 这里是捕鱼组件
 */

import React from 'react'
import styled from 'styled-components'
import { FeatureTitle } from '../../Box'
import { AroundFlex, StartFlex } from '../../Flex'
import { CommonSpan } from '../../Text'
import { ShuSwiper } from '../../Swiper'
import FishData from '../../../data/home/fish.json'

const TitleLayout = styled.div`
  white-space: nowrap;
  margin: 0 5px;
`
const ContentLayout = styled.div`
  width: 100%;
  height: 65%;
`
const TableTitleLayout = styled.div`
  width: 100%;
  height: 20px;
`
const TitleItemLayout = styled.div`
  width: 25%;
  height: 20px;
  text-align: center;
`
const TableContentLayout = styled.div`
  width: 100%;
  height: 12px;
`

const TableTitleItem = ({ title }) => (
  <TitleItemLayout>
    <CommonSpan active fontSize="12px">
      {title}
    </CommonSpan>
  </TitleItemLayout>
)

const WinItem = ({ value }) => (
  <TitleItemLayout>
    <CommonSpan fontSize="12px">{value}</CommonSpan>
  </TitleItemLayout>
)
const WinContent = ({ value }) => (
  <StartFlex mt="1">
    {Object.values(value).map((s, i) => (
      <WinItem key={i} value={s} />
    ))}
  </StartFlex>
)

const TableTitle = () => {
  const List = ['中奖名单', '投注', '中奖', '大厅']
  return (
    <TableTitleLayout>
      <StartFlex>
        {List.map((s, i) => (
          <TableTitleItem key={i} title={s} />
        ))}
      </StartFlex>
    </TableTitleLayout>
  )
}

const TableContent = () => {
  return (
    <TableContentLayout>
      <ShuSwiper data={FishData.top.data} Item={WinContent} />
    </TableContentLayout>
  )
}
const Content = () => (
  <ContentLayout>
    <TableTitle />
    <TableContent />
  </ContentLayout>
)

const Title = () => (
  <TitleLayout>
    <FeatureTitle font1={'中奖'} font2={'瞬间'} />
  </TitleLayout>
)
const Slot = () => (
  <AroundFlex>
    <Title width="20%" />
    <Content width="80%" />
  </AroundFlex>
)

export default Slot
