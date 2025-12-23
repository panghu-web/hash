import React, { useState } from 'react'
import styled from 'styled-components'
import IconFont from 'components/IconFont'
import { CenterFlex, StartFlex, Text, BetweenFlex, Img } from 'components/El'
import Wallet from 'components/Wallet'
import { navigate } from '@reach/router'
import withLogout from 'hoc/withLogout'
import Logo from 'components/Logo'
import { useDispatch, useSelector } from 'react-redux'
import { setShowModal } from '../../../../../slices/ui'
import Avatar from 'components/Avatar'
import Language from 'components/Language'
import SlidingMenu from './SlidingMenu'

const IMAGES = {
  home: require('../../assets/img/header/home.png'),
  caipiao: require('../../assets/img/header/caipiao.png'),
  yule: require('../../assets/img/header/yule.png'),
  tui: require('../../assets/img/header/tui.png'),
  cun: require('../../assets/img/header/cun.png'),
  fu: require('../../assets/img/header/fu.png'),
  ti: require('../../assets/img/header/ti.png'),
  dui: require('../../assets/img/header/dui.png')
}

const HeaderBox = styled.div`
  position: fixed;
  top: 0;
  width: 100%;
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  z-index: 4;
  box-shadow: 0 0 12px 0 #cfdff0;
  background-color: #fff;
`
const WithLogoutButton = withLogout(CenterFlex)

const BlockWrap = styled.div`
  width: 86px;
  height: 38px;
  background-color: ${props => (props.active ? '#5180f6' : '#f6f9fe')};
  border: ${props =>
    props.active ? '1px solid #5180f6' : '1px solid #f4f6f9'};
  border-radius: 8px;
  display: flex;
  gap: 6px;
  justify-content: center;
  align-items: center;
  cursor: pointer;
`
const data = [
  {
    img: 'home',
    text: '首页',
    link: '/'
  },
  {
    img: 'caipiao',
    text: '彩票',
    link: '',
    isDropdown: true,
    slidingMenuContent: 'caipiao'
  },
  {
    img: 'yule',
    text: '娱乐',
    link: '',
    isDropdown: true,
    slidingMenuContent: 'yule'
  },
  {
    img: 'tui',
    text: '推广',
    link: '/user/promote'
  },
  {
    img: 'fu',
    text: '福利',
    link: '/welfare'
  }
  // {
  //   img: 'cun',
  //   text: '存款',
  //   link: '/user/recharge'
  // },
  // {
  //   img: 'ti',
  //   text: '提现',
  //   link: '/user/withdraw'
  // },
  // {
  //   img: 'dui',
  //   text: '兑换',
  //   link: ''
  // }
]
const Item = ({
  img,
  text,
  link,
  isDropdown,
  slidingMenuContent,
  dispatch
}) => {
  const active = window.location.pathname === link
  const [hover, setHover] = useState(false)
  const _active = active || hover
  return (
    <CenterFlex
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      width="auto"
    >
      <BlockWrap
        active={_active}
        onClick={() => {
          if (img === 'dui') {
            dispatch(
              setShowModal({
                type: 'ExchangeModal',
                extra: {
                  tab: 'transfer'
                }
              })
            )
          } else {
            navigate(link)
          }
        }}
      >
        <Img src={IMAGES[img]} width="24px" height="auto" />
        <Text
          fontWeight={'bold'}
          color={_active ? 'white' : '#575e71'}
          fontSize="14px"
        >
          {text}
        </Text>
        {isDropdown && (
          <>
            <IconFont
              className="icon-xiajt"
              // className="icon-shang"
              style={{ fontSize: '6px', color: '#abb6cb' }}
            />
            <SlidingMenu
              show={hover}
              slidingMenuContent={slidingMenuContent}
              setHover={setHover}
            />
          </>
        )}
      </BlockWrap>
    </CenterFlex>
  )
}

export default props => {
  // const { t } = useTranslation()

  // const {
  //   HTitle = GameSwitch,
  //   handleBack = () => {
  //     navigate('/')
  //   }
  // } = props
  const dispatch = useDispatch()
  const { isAuthenticated, username } = useSelector(state => state.user)
  return (
    <HeaderBox>
      <BetweenFlex width="1300px" style={{}}>
        <Logo
          style={{
            left: '0px',
            gap: '10px'
          }}
          width="auto"
          height="40px"
          fontSize="20px"
          subFontSize="12px"
          domainFontSize="20px"
        />
        <StartFlex margin="0 200px 0 0" width="auto" style={{ gap: '10px' }}>
          {data.map(item => (
            <Item
              dispatch={dispatch}
              link={item.link}
              text={item.text}
              key={item.img}
              img={item.img}
              isDropdown={item.isDropdown}
              slidingMenuContent={item.slidingMenuContent}
            />
          ))}
        </StartFlex>
        {isAuthenticated ? (
          <StartFlex width="auto" style={{ gap: '10px' }}>
            <Avatar
              size={'25px'}
              showEdit={false}
              customHandleClick={() => {
                navigate('/user/recharge')
              }}
            />
            <Text fontSize="20px" color="#575e71">
              {username}
            </Text>
            <Wallet />
            <CenterFlex
              width="50px"
              color="#fff"
              height="24px"
              bg="#24b4a3"
              borderRadius="6px"
              style={{
                cursor: 'pointer'
              }}
              onClick={() => {
                navigate('/user/recharge')
              }}
            >
              <Text fontSize="12px" lineHeight="24px">
                存款
              </Text>
            </CenterFlex>
            <CenterFlex
              width="50px"
              color="#fff"
              height="24px"
              bg="active"
              borderRadius="6px"
              style={{
                cursor: 'pointer'
              }}
              onClick={() => {
                navigate('/user/withdraw')
              }}
            >
              <Text fontSize="12px" lineHeight="24px">
                提现
              </Text>
            </CenterFlex>
            <Language />
            <WithLogoutButton
              width="auto"
              height="auto"
              style={{
                cursor: 'pointer'
              }}
              // onClick={() => {
              //   dispatch(
              //     setShowModal({
              //       type: 'Login',
              //       extra: {}
              //     })
              //   )
              // }}
            >
              <IconFont
                className="icon-tuichu"
                style={{ fontSize: '22px', color: '#abb6cb' }}
              />
            </WithLogoutButton>
          </StartFlex>
        ) : (
          <CenterFlex
            style={{
              gap: '10px'
            }}
            height="40px"
            width="auto"
          >
            <CenterFlex
              width="50px"
              color="#fff"
              height="24px"
              borderRadius="6px"
              bg="active"
              style={{
                cursor: 'pointer'
              }}
              onClick={() => {
                dispatch(
                  setShowModal({
                    type: 'Login',
                    extra: {}
                  })
                )
              }}
            >
              <Text fontSize="12px" lineHeight="24px">
                登录
              </Text>
            </CenterFlex>
            <CenterFlex
              width="50px"
              color="#fff"
              bg="#24b4a3"
              height="24px"
              borderRadius="6px"
              style={{
                cursor: 'pointer'
              }}
              onClick={() => {
                dispatch(
                  setShowModal({
                    type: 'Register',
                    extra: {}
                  })
                )
              }}
            >
              <Text fontSize="12px" lineHeight="24px">
                注册
              </Text>
            </CenterFlex>
          </CenterFlex>
        )}
      </BetweenFlex>
    </HeaderBox>
  )
}
