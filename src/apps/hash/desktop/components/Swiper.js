/**
 * 横向轮播图组件
 * dotStyle:指示点样式
 * dotActiveStyle：当前激活的指示点样式
 * height：轮播组件
 */

import React from 'react'
import { Carousel } from 'antd-mobile'

const Swiper = ({ state, swiperIndex, setSwiperIndex, ...props }) => {
  const dotStyle = state.dotStyle
    ? state.dotStyle
    : {
        width: '10px',
        height: '4px',
        backgroundColor: 'rgba(228, 228, 228, 1)',
        borderRadius: '2px'
      }
  const dotActiveStyle = state.dotActiveStyle
    ? state.dotActiveStyle
    : {
        width: '10px',
        height: '4px',
        backgroundColor: 'rgba(237, 204, 94, 1)',
        borderRadius: '2px'
      }
  const height = state.height ? state.height : '148px'
  const infinite = state.infinite ? state.infinite : true
  const selectedIndex = swiperIndex ? swiperIndex : 0
  return (
    <Carousel
      {...props}
      dotStyle={dotStyle}
      dotActiveStyle={dotActiveStyle}
      infinite={infinite}
      selectedIndex={selectedIndex}
      afterChange={data => setSwiperIndex && setSwiperIndex(data)}
    >
      {state.data.map((s, index) => (
        <div style={{ height: height }} key={index}>
          {s}
        </div>
      ))}
    </Carousel>
  )
}

/**
 * 纵向滚动轮播图
 */

export const ShuSwiper = ({ data, Item, autoplay = true, ...props }) => {
  return (
    <Carousel
      vertical
      dots={false}
      dragging={false}
      swiping={false}
      autoplay={autoplay}
      infinite
    >
      {data.map((s, index) => (
        <Item key={index} value={s} {...props} {...s} />
      ))}
    </Carousel>
  )
}

export default Swiper
