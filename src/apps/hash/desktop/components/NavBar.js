/**
 * 遮罩层
 */

import React, { useEffect, useContext } from 'react'
import styled from 'styled-components'
import { useSelector, useDispatch } from 'react-redux'
import { Link, navigate } from '@reach/router'
import { copyTextToClipboard } from 'utils'
import Toast from './Toast'
import AuthContext from 'helpers/AuthContext'
import CONFIG from 'config'

import Icon from './IconFont'
import CenterFlex, { StartFlex, BetweenFlex, AroundFlex } from './Flex'
import { CommonSpan } from './Text'
import FillImg from './Img'
import { setMask, hideSideMenu } from 'slices/ui'
import { fetchWallets } from 'slices/wallet'

import { OnlineNumber } from './Number'

const navbarImg = {
  avatar: require('../assets/img/home/avatar.png'),
  v999_touxiang: require('../assets/img/user/v999_touxiang.png')
}

const avatarList = [
  { imgUrl: require('assets/vip/vip0.png') },
  { imgUrl: require('assets/vip/vip1.png') },
  { imgUrl: require('assets/vip/vip2.png') },
  { imgUrl: require('assets/vip/vip3.png') },
  { imgUrl: require('assets/vip/vip4.png') },
  { imgUrl: require('assets/vip/vip5.png') },
  { imgUrl: require('assets/vip/vip6.png') },
  { imgUrl: require('assets/vip/vip7.png') },
  { imgUrl: require('assets/vip/vip8.png') },
  { imgUrl: require('assets/vip/vip9.png') },
  { imgUrl: require('assets/vip/vip10.png') },
  { imgUrl: require('assets/vip/vip11.png') },
  { imgUrl: require('assets/vip/vip12.png') },
  { imgUrl: require('assets/vip/vip13.png') },
  { imgUrl: require('assets/vip/vip14.png') },
  { imgUrl: require('assets/vip/vip15.png') },
  { imgUrl: require('assets/vip/vip16.png') },
  { imgUrl: require('assets/vip/vip17.png') },
  { imgUrl: require('assets/vip/vip18.png') },
  { imgUrl: require('assets/vip/vip19.png') },
  { imgUrl: require('assets/vip/vip20.png') },
  { imgUrl: require('assets/vip/vip21.png') },
  { imgUrl: require('assets/vip/vip22.png') },
  { imgUrl: require('assets/vip/vip23.png') },
  { imgUrl: require('assets/vip/vip24.png') },
  { imgUrl: require('assets/vip/vip25.png') },
  { imgUrl: require('assets/vip/vip26.png') },
  { imgUrl: require('assets/vip/vip27.png') },
  { imgUrl: require('assets/vip/vip28.png') },
  { imgUrl: require('assets/vip/vip29.png') },
  { imgUrl: require('assets/vip/vip30.png') }
]

const Layout = styled.div`
  width: 49%;
  height: 100%;
  z-index: ${props => props.theme.zIndex[3]};
  position: fixed;
  right: 0;
  top: 0;
  box-shadow: 0px 3px 12px rgba(0, 0, 0, 0.6);
  background: ${props => props.theme.colors.navSide};
  display: ${props => (props.sideMenu ? 'block' : 'none')};
`
const TopLayout = styled.div`
  width: 100%;
  height: 60px;
`
const ContentLayout = styled.div`
  width: 100%;
  margin: 4px auto;
  border-top: 1px solid rgba(30, 46, 87, 1);
`
const QRCodeLayout = styled.div`
  width: 100%;
  height: 133px;
  border-bottom: 1px solid rgba(30, 46, 87, 1);
`
const BottomContentLayout = styled.div`
  width: 100%;
  height: 60px;
  margin: 4px auto;
  white-space: nowrap;
`
const ItemLayout = styled.div`
  width: 100%;
  height: 36px;
  line-height: 36px;
  border-bottom: 1px solid rgba(30, 46, 87, 1);
`
const AvatarLayout = styled.div`
  width: 100%;
  height: 40px;
  line-height: 40px;
`
const GoRegister = styled.div`
  text-align: center;
  line-height: 20px;
  color: ${props => props.theme.colors.white};
`
const TryPlayAvatar = styled.img`
  width: 30px;
  height: 30px;
  margin-right: 4px;
`
const Avatar = styled(FillImg)`
  width: 30px;
  height: 30px;
  margin-right: 4px;
`
/**
 * 游客身份
 */
const TryPlay = () => (
  <TopLayout>
    <AvatarLayout>
      <CenterFlex style={{ whiteSpace: 'nowrap' }}>
        <TryPlayAvatar src={navbarImg.avatar} />
        当前为
        <CommonSpan active>试玩账号</CommonSpan>登录
      </CenterFlex>
    </AvatarLayout>
    <GoRegister>
      还不是会员？
      <Link to="/register">
        <CommonSpan active>去注册!</CommonSpan>
      </Link>
    </GoRegister>
  </TopLayout>
)
/**
 * 登录成功后
 */
const AvatarContent = ({ level, username }) => (
  <BetweenFlex height="30px" mt="2" px="2">
    <StartFlex width="65%">
      <Avatar src={avatarList[level].imgUrl} />
      <CommonSpan fontSize="0">{username}</CommonSpan>
    </StartFlex>
    <CommonSpan active fontSize="0">
      VIP{level}
    </CommonSpan>
  </BetweenFlex>
)

const LoginInfo = () => {
  const { username, level } = useSelector(state => state.user)
  const { balance } = useSelector(state => state.wallet)
  const dispatch = useDispatch()
  return (
    <TopLayout>
      <Link
        to={'/user/home'}
        onClick={() => {
          dispatch(setMask())
          dispatch(hideSideMenu())
        }}
      >
        <AvatarContent level={level} username={username} />
        <BetweenFlex height="20px" mt="1" px="2">
          <div>
            <CommonSpan fontSize="0" mr="1">
              余额
            </CommonSpan>
            <CommonSpan active fontSize="0">
              {balance}
            </CommonSpan>
          </div>
          <CommonSpan fontSize="0">个人中心</CommonSpan>
        </BetweenFlex>
      </Link>
    </TopLayout>
  )
}

const Top = () => {
  const { isAuthenticated } = useSelector(state => state.user)
  return <div>{isAuthenticated ? <LoginInfo /> : <TryPlay />}</div>
}

const Little = styled.div`
  position: absolute;
  top: 10px;
  right: 0;
  width: 16px;
  height: 16px;
  border-radius: 16px;
  font-size: 12px;
  color: #3e1401;
  text-align: center;
  line-height: 16px;
  display: ${props => (props.name === '信箱' ? 'block' : 'none')};
`
const Item = ({ name, to, icon, value }) => {
  const dispatch = useDispatch()
  return (
    <Link
      to={to}
      onClick={() => {
        dispatch(setMask())
        dispatch(hideSideMenu())
      }}
    >
      <ItemLayout>
        <AroundFlex style={{ position: 'relative' }}>
          <Icon
            className={icon}
            style={{
              background: 'linear-gradient(to bottom, #fff4ef , #82a3de)',
              WebkitBackgroundClip: 'text',
              color: 'transparent'
            }}
          />
          <StartFlex width="73%">{name}</StartFlex>
          {Boolean(value) && <Little name={name}>{value}</Little>}
        </AroundFlex>
      </ItemLayout>
    </Link>
  )
}

const Content = ({ unreadCount }) => {
  const state = [
    { name: '特权', to: '/user/vip', icon: 'icon-wodetequan' },
    { name: '存款', to: '/user/deposit', icon: 'icon-cunkuan' },
    { name: '取款', to: '/user/withdraw', icon: 'icon-qukuan' },
    { name: '转账', to: '/user/transfer', icon: 'icon-zhuanzhang' },
    {
      name: '信箱',
      to: '/user/message',
      icon: 'icon-xinxi',
      value: unreadCount
    },
    { name: '帮助', to: '/help', icon: 'icon-bangzhu' }
  ]

  const data = state

  return (
    <ContentLayout>
      {data.map((s, i) => (
        <Item {...s} key={i} />
      ))}
    </ContentLayout>
  )
}

const QRCode = () => (
  <QRCodeLayout
    onClick={() => navigate(CONFIG.appLink.android)}
    style={{ marginBottom: window.screen.width <= 320 ? '40px' : '60px' }}
  >
    <AroundFlex flexDirection="column" height="94%">
      <FillImg src={CONFIG.downlaodAppImg} size={88} />
      <CommonSpan>下载APP</CommonSpan>
    </AroundFlex>
  </QRCodeLayout>
)

const OnlineNum = ({ title, value, ...props }) => (
  <div style={{ fontSize: '12px', margin: '4px 0' }} {...props}>
    <CommonSpan mr="1">{title}</CommonSpan>
    <CommonSpan active>{value}</CommonSpan>
  </div>
)

const C = props => {
  return <CommonSpan active>{props.children}</CommonSpan>
}

const BottomContent = () => (
  <BottomContentLayout>
    <BetweenFlex>
      <div>
        <div style={{ fontSize: '12px', margin: '4px 0' }}>
          <CommonSpan mr="1">在线人数</CommonSpan>
          <OnlineNumber component={C} />
        </div>
        <OnlineNum
          title={'易记域名:'}
          value={CONFIG.domain}
          onClick={() => {
            copyTextToClipboard(CONFIG.domain)
            Toast.info('已复制')
          }}
        />
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon
          className="icon-qiehuan"
          style={{
            background: 'linear-gradient(to bottom, #fff4ef , #82a3de)',
            WebkitBackgroundClip: 'text',
            color: 'transparent'
          }}
        />
        <div onClick={() => navigate(CONFIG.lineDetection)}>切换线路</div>
      </div>
    </BetweenFlex>
  </BottomContentLayout>
)

export const Setting = () => {
  const dispatch = useDispatch()
  return (
    <Link
      to="/user/setting"
      onClick={() => {
        dispatch(setMask())
        dispatch(hideSideMenu())
      }}
    >
      <CenterFlex height="30px">
        <Icon
          className="icon-setting"
          fontSize="26px"
          mr="2"
          style={{
            background: 'linear-gradient(to bottom, #fff4ef , #82a3de)',
            WebkitBackgroundClip: 'text',
            color: 'transparent'
          }}
        />
        <CommonSpan>设置</CommonSpan>
      </CenterFlex>
    </Link>
  )
}

const NavBar = () => {
  const { sideMenu } = useSelector(state => state.ui)
  const { unreadCount } = useSelector(state => state.message)
  const auth = useContext(AuthContext)
  const dispatch = useDispatch()
  useEffect(() => {
    auth.isAuthenticated && dispatch(fetchWallets()).catch(console.warn)
  }, [dispatch, auth.isAuthenticated])
  return (
    <Layout sideMenu={sideMenu}>
      <Top />
      <Content unreadCount={unreadCount} />
      <QRCode />
      {/* <Setting /> */}
      <BottomContent />
    </Layout>
  )
}
export default NavBar
