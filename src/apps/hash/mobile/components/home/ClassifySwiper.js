/*
 * 类型切换轮播图组件
 *
 */

import React from 'react'
import CenterFlex, { AroundFlex } from '../Flex.js'
import Icon from '../IconFont.js'
import { CommonSpan } from '../Text.js'
import hasData from 'hoc/hasData'

const Item = ({ icon, name, setSwiperIndex, swiperIndex, num }) => (
  <AroundFlex
    flexDirection="column"
    onClick={() => setSwiperIndex(num)}
    color={swiperIndex === num ? 'golds.2' : 'white'}
  >
    <Icon
      className={icon}
      style={
        swiperIndex === num
          ? { fontSize: '36px', color: '#FFD700' }
          : {
              fontSize: '36px',
              background: 'linear-gradient(to bottom, #f9f6ef , #82a3de)',
              WebkitBackgroundClip: 'text',
              color: 'transparent'
            }
      }
    />
    <CommonSpan
      size="small"
      style={swiperIndex === num ? { color: '#FFD700' } : {}}
    >
      {name}
    </CommonSpan>
  </AroundFlex>
)

const ClassifySwiper = ({ data, ...props }) => {
  return (
    <CenterFlex height="75px" bg="rgba(0, 0, 0, 0.4)">
      {data.map((s, i) => (
        <Item key={i} {...s} {...props} />
      ))}
    </CenterFlex>
  )
}

const data = [
  { icon: 'icon-huore', name: '热门', num: 0 },
  { icon: 'icon-zhibo', name: '真人', num: 1 },
  { icon: 'icon-qipai', name: '棋牌', num: 2 },
  { icon: 'icon-caipiao', name: '彩票', num: 3 },
  { icon: 'icon--', name: '电子', num: 4 },
  { icon: 'icon-buyu', name: '捕鱼', num: 5 },
  { icon: 'icon-jingji', name: '电竞', num: 6 },
  { icon: 'icon-tiyu', name: '体育', num: 7 }
]

export default hasData(data)(ClassifySwiper)
