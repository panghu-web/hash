/**
 * 移动端Logo组件
 */

import React from 'react'
import styled from 'styled-components'
import FillImg from './Img'
import CenterFlex from './Flex'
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
const LoginLogoLayout = styled.div`
  width: 253px;
  height: 62px;
  background: url(${props => props.src}) center center no-repeat;
  background-size: 100%;
  position: absolute;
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
const LoginLogoSwiper = styled.div`
  position: absolute;
  bottom: 2px;
  right: 5px;
  height: 20px;
  width: 108px;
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
/**
 * 登录logo
 */
const LogoItem = ({ imgUrl }) => (
  <img src={imgUrl} style={{ width: '100%', height: 'auto' }} alt="" />
)

export const LoginLogo = () => {
  const data = [{ imgUrl: logoImg.domain_1 }, { imgUrl: logoImg.domain_2 }]
  return (
    <CenterFlex height="160px" pt="44px">
      <LoginLogoLayout src={CONFIG.logo}>
        <LoginLogoSwiper>
          <ShuSwiper data={data} Item={LogoItem} />
        </LoginLogoSwiper>
      </LoginLogoLayout>
    </CenterFlex>
  )
}

/**
 * 启动游戏logo
 */

export const StartGameLogo = () => <FillImg src={CONFIG.logo} width="50%;" />
