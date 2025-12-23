/**
 * 移动端Logo组件
 */

import React from 'react'
import styled from 'styled-components'
import FillImg from './Img'
import CONFIG from 'config'
import { ShuSwiper } from './Swiper'

const logoImg = {
  yh2Logo: require(`../assets/img/logo/yh2_logo.png`),
  domain_1: require(`../assets/img/logo/domain_1.png`),
  domain_2: require(`../assets/img/logo/domain_2.png`)
}

const LogoLayout = styled.div`
  width: 70%;
  height: 100%;
`

const BgImg = styled.div`
  background: url(${props => props.bgSrc}) center no-repeat;
  background-size: 100%;
  height: 100%;
  width: 134px;
  margin: auto;
  position: relative;
`
const LogoSwiper = styled.div`
  position: absolute;
  bottom: 6px;
  right: -6px;
  width: 65px;
`

/**
 * 头部logo
 */
const Item = ({ imgUrl }) => (
  <img src={imgUrl} style={{ width: '63px', height: '9px' }} alt="" />
)
export const Logo = () => {
  const data = [{ imgUrl: logoImg.domain_1 }, { imgUrl: logoImg.domain_2 }]
  return (
    <LogoLayout>
      <BgImg bgSrc={logoImg.tyc2Logo}>
        <LogoSwiper>
          <ShuSwiper data={data} Item={Item} />
        </LogoSwiper>
      </BgImg>
    </LogoLayout>
  )
}
//

/**
 * 启动游戏logo
 */

export const StartGameLogo = () => <FillImg src={CONFIG.logo} width="50%;" />
