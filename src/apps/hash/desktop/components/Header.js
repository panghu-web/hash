/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React, { useContext, useState } from 'react'
import styled from 'styled-components'
import { useDispatch } from 'react-redux'
import AuthContext from 'helpers/AuthContext'
import { setMask, showSideMenu } from 'slices/ui'
import { hideGameTransfer } from 'slices/gameTransfer'
import IconFont from './IconFont'
import FillImg from './Img'
import CenterFlex, { StartFlex, BetweenFlex } from './Flex'
import Text, { CommonSpan } from './Text.js'
import { Logo } from './Logo'
import withServer from 'hoc/withServer'
import { fetchUnreadMessages } from 'slices/message'
import { fetchWallets } from 'slices/wallet'
import { navigate } from '@reach/router'
import useService from 'hooks/useService'

const Img = {
  searchIcon: require('../assets/img/classify/slot/search.svg'),
  tg: require('../assets/img/home/about/tg.png'),
  kf: require('../assets/img/home/about/kf.jpg')
}
// export const HeaderBox = styled.div`
//   position: fixed;
//   top: 0;
//   width: 100%;
//   height: 44px;
//   display: flex;
//   flex-direction: row;
//   border-bottom: 1px solid;
//   box-sizing: border-box;
//   z-index: ${props => props.theme.zIndex[1]};
//   background: ${props => props.theme.colors.default};
//   border-color: ${props => props.borderColor || props.theme.colors.active};
// `
export const HeaderBox = styled.div`
  position: fixed;
  top: 0;
  width: 100%;
  max-width: 500px;
  height: 44px;
  display: flex;
  flex-direction: row;
  box-sizing: border-box;
  z-index: ${props => props.theme.zIndex[1]};
  background: ${props => props.bgc || props.theme.colors.white};
`
const RightLayout = styled.div`
  width: 15%;
  height: 100%;
`
const HeaderTitleLayout = styled.div`
  width: 70%;
  height: 100%;
  text-align: center;
  line-height: 44px;
  position: relative;
  font-size: ${props => props.fs || '16px'};
  color: ${props =>
    props.color
      ? props.color
      : props.light
      ? props.theme.colors.white
      : props.theme.colors.active};
`
const ServerLayout = styled.div`
  position: absolute;
  right: 42px;
  width: 67px;
`
const SlideBox = styled.div`
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  position: fixed;
  top: 44px;
  left: 0;
  z-index: 2;
  display: ${props => (props.show ? 'block' : 'none')};
`

const ShowBox = styled(BetweenFlex)`
  width: 100%;
  padding: 20px 10px;
  flex-wrap: wrap;
  height: auto;
  background-color: rgba(1, 28, 84, 0.8);
  border-bottom: 1px solid #edcc5e;
`
const Item = styled(StartFlex)`
  width: 48%;
  height: 40px;
  border: 1px solid #edcc5e;
  border-radius: 6px;
  box-sizing: border-box;
  color: #edcc5e;
  margin-bottom: 20px;
`
const Role = styled(CenterFlex)`
  font-size: 14px;
  width: 20px;
  height: 20px;
  position: absolute;
  left: 63%;
  top: 30%;
  transform: ${props => (props.flag ? 'rotate(90deg)' : 'rotate(-90deg)')};
  transition: ${props => (props.flag ? '0.3s' : '0.3s')};
`

//返回上一步箭头
export const GoBack = ({ active = true, color, fs = '16px', style = {} }) => (
  <StartFlex
    width="15%"
    alignItems="center"
    onClick={() => window.history.go(-1)}
    style={style}
  >
    <IconFont
      className="icon-fanhui"
      style={{ fontSize: fs, marginLeft: '10px' }}
      color={color}
      active={active}
    />
  </StartFlex>
)

export const HideGoBack = ({
  active = true,
  color,
  fs = '16px',
  style = {}
}) => (
  <StartFlex width="15%" alignItems="center" style={style}>
    <IconFont
      className="icon-fanhui"
      style={{ fontSize: fs, marginLeft: '10px' }}
      color={'transparent'}
      active={active}
    />
  </StartFlex>
)

//标题
export const HeaderTitle = ({ title, light, color, fs }) => (
  <HeaderTitleLayout light={light} color={color} fs={fs}>
    {title}
  </HeaderTitleLayout>
)
//极速存款标题
const DepositTitle = ({ title, handleTile, flag }) => (
  <HeaderTitleLayout
    onClick={() => {
      handleTile()
    }}
  >
    {title}
    <Role flag={flag}>
      <IconFont className="icon-fanhui" active style={{ fontSize: '12px' }} />
    </Role>
  </HeaderTitleLayout>
)
//右边导航栏
export const Right = () => {
  const dispatch = useDispatch()
  const auth = useContext(AuthContext)
  return (
    <RightLayout
      onClick={() => {
        dispatch(hideGameTransfer())
        dispatch(setMask())
        dispatch(showSideMenu())
        auth.isAuthenticated &&
          dispatch(fetchUnreadMessages()).catch(console.warn)
        auth.isAuthenticated && dispatch(fetchWallets()).catch(console.warn)
      }}
    >
      <CenterFlex>
        <IconFont className="icon-xiaofenlei" color="#BE9E58" fontSize="16px" />
      </CenterFlex>
    </RightLayout>
  )
}
//右边搜索
export const Search = () => {
  return (
    <RightLayout
      onClick={() => {
        navigate('/search')
      }}
    >
      <CenterFlex>
        <img src={Img.searchIcon} alt="" />
      </CenterFlex>
    </RightLayout>
  )
}
//首页左边
const Service = ({ color = '#4080FF' }) => (
  <IconFont
    className="icon-kefu"
    style={{ fontSize: '20px', marginRight: '0px', color }}
  />
)
const ServiceModalButton = ({ color = '#4080FF' }) => {
  const { handleOpenServiceModel } = useService()
  return (
    <IconFont
      onClick={() => handleOpenServiceModel()}
      className="icon-kefu"
      style={{ fontSize: '20px', marginRight: '0px', color }}
    />
  )
}

const Server = withServer(Service)

const Screen = ({ showScreen }) => (
  <Text
    size="small"
    ml="1"
    color="#94A5D4"
    onClick={() => {
      showScreen()
    }}
  >
    筛选
  </Text>
)
//筛选头部
export const ScreenHeader = ({ title, showScreen }) => (
  <HeaderBox>
    <GoBack color="#bfd7fe" active={false} fs="14px" />
    <HeaderTitle color="#bfd7fe" title={title} fs="14px" />
    <Screen showScreen={showScreen} />
  </HeaderBox>
)
//搜索头部
export const SearchHeader = ({ title }) => (
  <HeaderBox borderColor="transparent">
    <GoBack color="#333333" active={false} />
    <HeaderTitle title={title} color="#333333" />
    <Search />
  </HeaderBox>
)
//主流头部
export const MainHeader = ({ title }) => (
  <HeaderBox>
    <GoBack />
    <HeaderTitle title={title} />
    <ServerLayout>
      <Server style={{ width: '100%' }} />
    </ServerLayout>
    <Right />
  </HeaderBox>
)

export const Header = ({
  title,
  hideBack = false,
  bgc = 'white',
  textColor = '#333',
  serverColor = '#4080FF',
  right = null
}) => (
  <HeaderBox bgc={bgc}>
    {!hideBack ? (
      <GoBack color={textColor} active={false} fs="14px" />
    ) : (
      <HideGoBack color={textColor} active={false} fs="14px" />
    )}
    <HeaderTitle color={textColor} title={title} fs="14px" />
    <div
      style={{
        position: 'absolute',
        right: '10px',
        top: '10px',
        minWidth: '20px',
        width: 'auto'
      }}
    >
      {right || <ServiceModalButton color={serverColor} />}
    </div>
  </HeaderBox>
)
//透明頭部
const TransparentHeaderBox = styled(HeaderBox)`
  background-color: transparent;
`
export const TransparentHeader = ({ title }) => (
  <TransparentHeaderBox>
    <GoBack color="#d7d7d7" active={false} fs="14px" />
    <HeaderTitle color="#d7d7d7" title={title} fs="14px" />
  </TransparentHeaderBox>
)
//一般头部
export const NormalHeader = ({ title }) => (
  <HeaderBox borderColor="transparent">
    <GoBack color="#4E3111" active={false} />
    <HeaderTitle title={title} color="#4E3111" />
  </HeaderBox>
)

//不要客服
export const OtherHeader = ({ title }) => (
  <HeaderBox>
    <GoBack />
    <HeaderTitle title={title} />
    <Right />
  </HeaderBox>
)

//首页头部
export default () => (
  <HeaderBox>
    <Server style={{ width: '20%' }} />
    <Logo />
    <Right />
  </HeaderBox>
)

//没有返回按键的头部
export const NoGoBackHeader = ({ title }) => (
  <HeaderBox>
    <div style={{ width: '15%' }} />
    <HeaderTitle title={title} />
    <ServerLayout>
      <Server style={{ width: '100%' }} />
    </ServerLayout>
    <Right />
  </HeaderBox>
)

//极速存款头部
const SpeedHeader = ({
  title,
  setActiveIndex,
  setChannel,
  data,
  setStep,
  handleChange
}) => {
  const [flag, setFlag] = useState(false) //控制箭头方向
  return (
    <HeaderBox>
      <StartFlex
        width="15%"
        alignItems="center"
        onClick={() => {
          setActiveIndex(0)
          setChannel(data[0])
          setStep('Deposit')
        }}
      >
        <IconFont
          className="icon-fanhui"
          style={{ fontSize: '16px', marginLeft: '10px' }}
          active
        />
      </StartFlex>
      <DepositTitle
        title={title}
        handleTile={() => {
          setFlag(!flag)
        }}
        flag={flag}
      />
      <SlideBox show={flag} onClick={() => setFlag(false)}>
        <ShowBox>
          {data.map((item, index) => {
            return (
              <Item
                key={index}
                onClick={() => {
                  setActiveIndex(index)
                  handleChange(item)
                  setFlag(false)
                }}
              >
                <FillImg
                  src={item.img}
                  style={{
                    width: '31px',
                    height: '26px',
                    margin: 'auto 10px'
                  }}
                />
                <CommonSpan>{item.alias}</CommonSpan>
              </Item>
            )
          })}
        </ShowBox>
      </SlideBox>
      <ServerLayout>
        <Server style={{ width: '100%' }} />
      </ServerLayout>
      <Right />
    </HeaderBox>
  )
}

//充值专用头部
export const DepositHeader = ({
  title,
  jisuDepositIndex,
  activeIndex,
  step,
  jisuData,
  ...props
}) => {
  const flag = jisuDepositIndex === activeIndex && step === 'Deposit' //判断是否是极速存款
  return (
    <>
      {flag ? (
        <SpeedHeader title={jisuData.alias} {...props} />
      ) : (
        <MainHeader title={title} />
      )}
    </>
  )
}

export const UserHomeHeader = ({ title }) => (
  <HeaderBox bgc={'transparent'}>
    <GoBack color="white" active={false} fs="14px" />
    <HeaderTitle color="white" title={title} fs="14px" />
  </HeaderBox>
)
