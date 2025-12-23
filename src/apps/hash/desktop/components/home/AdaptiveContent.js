/**
 * 首页自适应内容区域
 */

import React from 'react'
import styled from 'styled-components'
import Swiper from '../Swiper'
import FillImg from '../Img'
import { Link } from '@reach/router'
import { BetweenFlex } from '../Flex'
import { CommonSpan } from '../Text'

const Layout = styled.div`
  width: 96%;
  padding-top: 18px;
  padding-bottom: 10px;
  margin: auto;
`
const guideSwiperImg = {
  swiper6: require('../../assets/img/home/swiper_6.png'),
  swiper7: require('../../assets/img/home/swiper_7.png'),
  swiper8: require('../../assets/img/home/swiper_8.png')
}
const ImgLine = {
  line: require('../../assets/img/user/draw.png')
}

const Box = styled(BetweenFlex)`
  width: 100%;
  height: 100%;
`
const Line = styled.div`
  line-height: 20px;
  text-align: center;
  display: flex-box;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
`
//到底啦组件
const Draw = () => (
  <Box>
    <Line style={{ width: '25%', marginLeft: '10%' }}>
      <FillImg src={ImgLine.line} />
    </Line>
    <Line style={{ width: '20%' }}>
      <CommonSpan style={{ color: '#666666' }}>到底啦</CommonSpan>
    </Line>
    <Line style={{ width: '25%', marginRight: '10%' }}>
      <FillImg src={ImgLine.line} />
    </Line>
  </Box>
)

const state = {
  data: [
    <Link to="/discount?need=Wash" state={{ need: 'Wash' }}>
      <FillImg src={guideSwiperImg.swiper6} />
    </Link>,
    <Link to="/discount?need=Week" state={{ need: 'Week' }}>
      <FillImg src={guideSwiperImg.swiper7} />
    </Link>,
    <Link to="/discount?need=Wisdom" state={{ need: 'Wisdom' }}>
      <FillImg src={guideSwiperImg.swiper8} />
    </Link>
  ]
}
const AdaptiveContent = () => {
  const screenHeight = window.screen.height

  return (
    <Layout>
      {screenHeight >= 700 && screenHeight <= 800 && <Draw />}
      {screenHeight > 800 && (
        <Swiper state={state} autoplay={true} dots={false} />
      )}
    </Layout>
  )
}

export default AdaptiveContent
