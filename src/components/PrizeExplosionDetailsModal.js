import React from 'react'
import styled, { keyframes, css } from 'styled-components'
import dayjs from 'dayjs'
import useEnterGame from 'hooks/useEnterGame'
import Countup from 'components/Countup'
import { BetweenFlex, StartFlex, CenterFlex, Text, Img } from 'components/El'
import ScrollView from 'components/ScrollView'
import { MEDIA_URL } from 'constants.js'
import { hasMobile } from 'utils'
import { useDispatch, useSelector } from 'react-redux'
import { setVisible } from 'slices/ui'

const isMobile = hasMobile()

const maskStyle = {
  position: 'fixed',
  zIndex: 111,
  left: 0,
  top: 0,
  width: '100vw',
  height: '100vh',
  background: 'rgba(0,0,0,0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'opacity 0.2s'
}

const Mask = ({
  visible,
  onClick,
  destroyOnClose = true,
  style = {},
  children,
  ...rest
}) => {
  if (!visible && destroyOnClose) return null
  return (
    <div
      style={{
        ...maskStyle,
        ...style,
        pointerEvents: visible ? 'auto' : 'none',
        opacity: visible ? 1 : 0
      }}
      onClick={onClick}
      {...rest}
    >
      {children}
    </div>
  )
}

const backgroundAnimation = (image1, image2) => keyframes`
  0% {
    background-image: url(${image1});
  }
  50% {
    background-image: url(${image2});
  }
  100% {
    background-image: url(${image1});
  }
`

const AnimatedBackground = styled(BetweenFlex)`
  animation: ${props =>
    css`
      ${backgroundAnimation(props.image1, props.image2)} 0.3s linear infinite
    `};
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
`
const PayoutAmount = styled(Text)`
  font-family: -apple-system-font, helvetica neue, arial, sans-serif;
  background: linear-gradient(90deg, #e4ad5f 0%, #db8d21 100%);
  -webkit-background-clip: text; /* 适用于 Safari */
  -webkit-text-fill-color: transparent; /* 使文本透明 */
`
const PayoutAmountCom = ({ id }) => {
  return (
    <PayoutAmount
      id={id}
      fontSize="13px"
      lineHeight="16px"
      fontWeight="600"
    ></PayoutAmount>
  )
}

const rotateAnimation = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`
const RotatingImage = styled(Img)`
  width: 140px;
  height: 140px;
  animation: ${rotateAnimation} 8s linear infinite;
  position: absolute;
`
const PrizeExplosionDetailsModal = ({ visible, extra, handleToggle }) => {
  const { item = {}, data = [] } = extra
  const { enterGame } = useEnterGame()
  const handleStartGame = item => {
    enterGame({
      ...item,
      h5_code: item?.code,
      id: item?.game_id
    })
  }
  return (
    <Mask
      visible={visible}
      destroyOnClose={true}
      style={{
        backdropFilter: 'blur(5px)'
      }}
    >
      <CenterFlex
        height="100vh"
        style={isMobile ? {} : { transform: 'scale(1.2)' }}
        onClick={() => {
          handleToggle && handleToggle()
        }}
      >
        <CenterFlex
          width="300px"
          height="auto"
          style={{ position: 'relative' }}
          onClick={e => {
            e.stopPropagation()
          }}
        >
          <Img
            src={require('assets/home/close.png')}
            width="24px"
            height="24px"
            onClick={e => {
              handleToggle && handleToggle()
            }}
            style={{
              position: 'absolute',
              top: '-15px',
              right: '-15px',
              cursor: 'pointer'
            }}
          />
          <Img
            src={require('assets/home/pedbg.png')}
            width="100%"
            height="auto"
          />

          <StartFlex
            flexDirection="column"
            style={{ position: 'absolute', top: 0 }}
            width="100%"
            height="100%"
          >
            <StartFlex height="auto" mt="65px" pl="15px">
              <Img
                src={require('assets/home/touxiang.png')}
                width="50px"
                height="50px"
              />
              <CenterFlex flexDirection="column" width="auto" ml="10px">
                <Text color="#fff" fontSize="12px">
                  恭喜玩家
                </Text>
                <Text color="#fff" fontSize="14px" fontWeight="600">
                  {item?.username}
                </Text>
              </CenterFlex>
            </StartFlex>
            <CenterFlex mt="5px" height="19px">
              <Text color="#fff" fontSize="11px" lineHeight="19px">
                {dayjs(item?.timestamp).format('YYYY-MM-DD HH:mm:ss')}
              </Text>
            </CenterFlex>
            <AnimatedBackground
              image1={require('assets/home/bjxqbg1.png')}
              image2={require('assets/home/bjxqbg2.png')}
              height="54px"
              width="95%"
            >
              <CenterFlex flexDirection="column" flex="1">
                <Text color="#aaa" fontSize="11px" lineHeight="11px">
                  下注金额
                </Text>
                <CenterFlex height="20px">
                  <Text
                    color="#fff"
                    fontSize="13px"
                    lineHeight="16px"
                    fontWeight="600"
                  >
                    ¥{item?.bet_amount}
                  </Text>
                </CenterFlex>
              </CenterFlex>
              <CenterFlex
                width="0.5px"
                height="20px"
                bg="rgba(245,245,245,0.3)"
              />
              <CenterFlex flexDirection="column" flex="1">
                <Text color="#aaa" fontSize="11px" lineHeight="11px">
                  赔率倍数
                </Text>
                <CenterFlex height="20px">
                  <Text
                    color="#fff"
                    fontSize="12px"
                    lineHeight="12px"
                    fontWeight="600"
                  >
                    x{item?.odds}
                  </Text>
                </CenterFlex>
              </CenterFlex>
              <CenterFlex
                width="0.5px"
                height="20px"
                bg="rgba(245,245,245,0.3)"
              />
              <CenterFlex flexDirection="column" minWidth="40%" width="auto">
                <Text color="#aaa" fontSize="11px" lineHeight="11px">
                  派彩金额
                </Text>
                <CenterFlex height="20px">
                  <Countup
                    start={1000}
                    end={item?.payout_amount}
                    name={`PrizeExplosionDetailsModal-${item?.game_id}`}
                    Component={PayoutAmountCom}
                    prefix={'¥'}
                    duration={0.9}
                  />
                </CenterFlex>
              </CenterFlex>
            </AnimatedBackground>
            <CenterFlex
              height="auto"
              mt="10px"
              onClick={() => {
                handleStartGame(item)
              }}
            >
              <CenterFlex
                width="72px"
                height="auto"
                style={{
                  position: 'relative',
                  zIndex: 2
                }}
              >
                <RotatingImage src={require('assets/home/bjgx.png')} />
                <Img
                  width="72px"
                  height="auto"
                  borderRadius="8px"
                  src={`${MEDIA_URL}${item.h5_img}`}
                  style={{
                    position: 'relative',
                    zIndex: 2
                  }}
                />
              </CenterFlex>
              <CenterFlex width="auto" flexDirection="column" ml="30px">
                <Text color="#fff" fontSize="14px" lineHeight="20px">
                  - 爆奖游戏 -
                </Text>
                <Text
                  color="#fec616"
                  fontSize="16px"
                  fontWeight="600"
                  lineHeight="24px"
                >
                  {item?.name}
                </Text>
                <CenterFlex
                  padding="0 8px"
                  color="#fff"
                  fontSize="12px"
                  mt="2px"
                  lineHeight="20px"
                  width="auto"
                  height="20px"
                  borderRadius="10px"
                  bg="rgba(255,255,255,0.2)"
                >
                  {item?.platform}
                </CenterFlex>
              </CenterFlex>
            </CenterFlex>
            <CenterFlex
              height="36px"
              width="162px"
              mt="15px"
              borderRadius="18px"
              boxShadow="0px 0px 13px 0px #FFFFFF inset"
              color="#fff"
              fontWeight="600"
              onClick={() => {
                handleStartGame(item)
              }}
              style={{
                cursor: 'pointer',
                background:
                  'linear-gradient(139.88deg, #E77BFF 0.88%, #FF22A8 78.18%)'
              }}
            >
              立即跟注
            </CenterFlex>
            <CenterFlex height="auto" padding="0 13px" mt="10px">
              <ScrollView>
                <StartFlex
                  style={{ gap: '8px' }}
                  width={'auto'}
                  height={`48px`}
                >
                  {data.map((s, i) => {
                    return (
                      <Img
                        key={i}
                        height={`48px`}
                        width={`auto`}
                        src={`${MEDIA_URL}${s.h5_img}`}
                        borderRadius="6px"
                        style={{
                          objectFit: 'cover',
                          cursor: 'pointer'
                        }}
                        onClick={() => {
                          handleStartGame(s)
                        }}
                      />
                    )
                  })}
                </StartFlex>
              </ScrollView>
            </CenterFlex>
          </StartFlex>
        </CenterFlex>
      </CenterFlex>
    </Mask>
  )
}

export default () => {
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const show = visible && type === 'PrizeExplosionDetailsModal'
  return visible ? (
    <PrizeExplosionDetailsModal
      visible={show}
      extra={extra}
      handleToggle={() => {
        dispatch(setVisible(false))
      }}
    />
  ) : null
}
