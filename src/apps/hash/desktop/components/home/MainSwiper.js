/**
 *
 * 这里是主要区域
 */

import styled from 'styled-components'
import React from 'react'
import Swiper from '../Swiper'

import HotContent from './hot/HotContent'
import LiveContent from './live/LiveContent'
import ChessContent from './chess/ChessContent'
import ESortContent from './esport/ESportContent'
import FishContent from './fish/FishContent'
import LotteryContent from './lottery/LotteryContent'
import SlotContent from './slot/SlotContent'
import SportContent from './sport/SportContent'

const Layout = styled.div`
  width: 100%;
  height: 190px;
  background: rgba(0, 0, 0, 0.3);
`
const state = {
  data: [
    <HotContent />,
    <LiveContent />,
    <ChessContent />,
    <LotteryContent />,
    <SlotContent />,
    <FishContent />,
    <ESortContent />,
    <SportContent />
  ],
  height: '190px'
}

const MainSwiper = props => {
  return (
    <Layout>
      <Swiper state={state} {...props} dots={false} />
    </Layout>
  )
}

export default MainSwiper
