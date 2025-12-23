/**
 * 实时信息提示轮播图
 */

import React from 'react'
import styled from 'styled-components'
import Swiper from '../Swiper'
import Hot from './hot'
import Live from './live'
import Chess from './chess'
import Lottery from './lottery'
import Slot from './slot'
import Fish from './fish'
import ESport from './esport'
import Sport from './sport'

const Layout = styled.div`
  width: 100%;
  height: 70px;
  margin: 5px auto;
  background-color: rgba(0, 0, 0, 0.4);
`
const state = {
  data: [
    <Hot />,
    <Live />,
    <Chess />,
    <Lottery />,
    <Slot />,
    <Fish />,
    <ESport />,
    <Sport />
  ],
  height: '70px',
  dotStyle: {
    width: '6px',
    height: '4px'
  }
}

const RealTimeSwiper = props => {
  return (
    <Layout>
      <Swiper state={state} {...props} />
    </Layout>
  )
}

export default RealTimeSwiper
