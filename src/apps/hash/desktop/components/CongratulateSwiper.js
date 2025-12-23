/**
 *
 * 分类页 祝贺轮播组件
 */

import React from 'react'
import styled from 'styled-components'
import { ShuSwiper } from './Swiper'

import CenterFlex from './Flex'
import { CommonSpan } from './Text'

const SwiperLayout = styled.div`
  position: fixed;
  z-index: 1;
  top: 88px;
  height: 26px;
  width: 100%;
`
const SwiperItem = ({ value, colorOpt }) => (
  <CenterFlex>
    <CenterFlex color="white">
      <CommonSpan color={colorOpt.active} fontSize="10px" mr="1">
        中奖名单
      </CommonSpan>
      <CommonSpan color={colorOpt.default} fontSize="10px" mr="1">
        恭喜
      </CommonSpan>
      <CommonSpan
        mr="1"
        color={colorOpt.active}
        active={!colorOpt.active}
        fontSize="10px"
      >
        {value.username}
      </CommonSpan>
      <CommonSpan color={colorOpt.default} fontSize="10px" mr="1">
        在
      </CommonSpan>
      <CommonSpan
        color={colorOpt.active}
        active={!colorOpt.active}
        fontSize="10px"
        mr="1"
      >
        {value.platform}
      </CommonSpan>
      <CommonSpan color={colorOpt.default} fontSize="10px" mr="1">
        喜中大奖！
      </CommonSpan>
      <CommonSpan
        color={colorOpt.active}
        active={!colorOpt.active}
        fontSize="10px"
      >
        {value.title}
      </CommonSpan>
    </CenterFlex>
  </CenterFlex>
)

const CongratulateSwiper = ({ data, bg, ...rest }) => {
  return (
    <SwiperLayout {...rest}>
      <CenterFlex bg={bg || 'tabBgColor'} style={{ backgroundColor: '#fff' }}>
        <ShuSwiper
          data={data}
          Item={SwiperItem}
          colorOpt={{
            default: '#7f7f7f',
            active: 'rgba(163, 124, 60, 0.996078431372549)'
          }}
        />
      </CenterFlex>
    </SwiperLayout>
  )
}

export default CongratulateSwiper
