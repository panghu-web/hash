/**
 *
 * 这里是电竞组件
 */

import React from 'react'
import styled from 'styled-components'
import { FeatureTitle } from '../../Box'
import { BetweenFlex } from '../../Flex'
import { ShuSwiper } from '../../Swiper'
import MatchSwiper from '../../MatchSwiper'
import EsportData from '../../../data/home/esport.json'
import launchGame from 'hoc/launchGame'

const TitleLayout = styled.div`
  white-space: nowrap;
  margin: 0 10px;
`
const ContentLayout = styled.div`
  width: 100%;
  height: 85%;
`
const Title = () => (
  <TitleLayout>
    <FeatureTitle font1="赛事" font2="提醒" />
  </TitleLayout>
)
const GoGameItem = launchGame(MatchSwiper)

const Content = () => {
  return (
    <ContentLayout>
      <ShuSwiper data={EsportData.top.data} Item={GoGameItem} />
    </ContentLayout>
  )
}
const ESport = () => (
  <BetweenFlex height="60px">
    <Title width="20%" />
    <Content width="80%" />
  </BetweenFlex>
)

export default ESport
