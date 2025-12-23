/**
 * 首页轮播图主要区域
 *
 */

import React, { useState } from 'react'
import styled from 'styled-components'

import RealTimeSwiper from './RealTimeSwiper'
import ClassifySwiper from './ClassifySwiper'
import MainSwiper from './MainSwiper'

const Layout = styled.div``
const HomeContent = () => {
  const [swiperIndex, setSwiperIndex] = useState(0)

  return (
    <Layout>
      <RealTimeSwiper
        swiperIndex={swiperIndex}
        setSwiperIndex={setSwiperIndex}
      />
      <ClassifySwiper
        swiperIndex={swiperIndex}
        setSwiperIndex={setSwiperIndex}
      />
      <MainSwiper swiperIndex={swiperIndex} setSwiperIndex={setSwiperIndex} />
    </Layout>
  )
}

export default HomeContent
