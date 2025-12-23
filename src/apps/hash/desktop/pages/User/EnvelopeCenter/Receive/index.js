import React, { useState, useEffect } from 'react'
import { navigate } from '@reach/router'
import styled from 'styled-components'
import Countdown from 'react-countdown'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import * as queryString from 'query-string'
import MessageModel from 'components/MessageModel'
import { Flex, StartFlex, CenterFlex, BetweenFlex, Text } from 'components/El'
import ReceiveModal from './ReceiveModal'
import { recvNoLogin, recvLogin, fetchRedPacketOfficial } from 'slices/envelope'
import { setLocalCache } from 'utils'
import useStartBehavior from 'hooks/useStartBehavior'

const receiveBg = require('assets/envelope/receive_bg.jpg')
const receiveBtn = require('assets/envelope/receive_btn.png')

const Container = styled.div`
    position: fixed;
    left: 50%;
    transform: translateX(-50%);
    top: 0;
    width: 100vw;
    height: 100vh;
    max-width: 500px;
    z-index: 100;
    background-image: url("${receiveBg}");
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    overflow: hidden;
`
const CountdownText = styled(Text)`
  font-family: 'D-DIN-PRO';
  font-size: 32px;
  font-weight: bold;
  color: #fff;
  margin-top: 5px;
`

const Button = styled(CenterFlex)`
    width: 184px;
    height: 40px;
    font-size: 16px;
    font-weight: 600;
    color: #a2361f;
    background-image: url("${receiveBtn}");
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    overflow: hidden;
`
// 提示去登录和去注册弹窗
const LoginAndRegisterModalContent = ({ hideClick }) => {
  const { startLogin } = useStartBehavior()
  const { t } = useTranslation()
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71">
          <Text color="#ff3636">{t('此红包需要先注册才能领取')}</Text>
        </Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            setLocalCache('red_receive', window.location.href)
            navigate('/register', {
              replace: true
            })
            hideClick()
          }}
        >
          {t('去注册')}
        </CenterFlex>
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            setLocalCache('red_receive', window.location.href)
            startLogin()
            // hideClick()
          }}
        >
          {t('去登录')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

const ReceiveEnvelope = () => {
  const params = queryString.parse(window.location.search)
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector(state => state.user)
  const [status, setStatus] = useState('fail')
  const [visible, setVisible] = useState(false)
  const [visibleModal, setVisibleModal] = useState(false)
  const [data, setData] = useState({})
  const [confData, setConfData] = useState({})
  const [expiredTime, setExpiredTime] = useState(Number(params.expired_time))

  useEffect(() => {
    dispatch(fetchRedPacketOfficial())
      .then(res => {
        if (res.code === 0 && res.data) {
          setConfData(res.data)
        }
      })
      .catch(error => console.log(error))
  }, [dispatch])

  const handleReceive = async () => {
    try {
      if (params?.no) {
        const request = isAuthenticated ? recvLogin : recvNoLogin
        const res = await dispatch(request({ red_packet_no: params.no }))
        if (res.code === '0' && res.succeeded === 'True') {
          setStatus('success')
          setData(res.data)
          setExpiredTime(0)
        }
        setVisible(true)
      }
    } catch (error) {
      setExpiredTime(0)
      if (error.code === 40043) {
        setVisibleModal(true)
      } else {
        setVisible(true)
      }
    }
  }

  return (
    <Container>
      <Flex
        flexDirection="column"
        height="auto"
        style={{
          position: 'absolute',
          left: 0,
          top: '50.6vh'
        }}
      >
        <CenterFlex flexDirection="column" height="auto">
          <Text color="#fff50d" fontSize="14px">
            {t('红包倒计时')}
          </Text>
          <Countdown
            daysInHours={true}
            date={expiredTime}
            renderer={time => {
              const { formatted } = time
              return (
                <CountdownText>
                  {formatted.hours}:{formatted.minutes}:{formatted.seconds}
                </CountdownText>
              )
            }}
          />
        </CenterFlex>
        <CenterFlex flexDirection="column" height="auto" mt="15vh">
          <Button onClick={handleReceive}>领取红包</Button>
        </CenterFlex>
        <CenterFlex flexDirection="column" height="auto" mt="15px">
          <Text fontSize="14px" color="#fff">
            领取红包，畅快游戏！美妙体验，无与伦比！
          </Text>
        </CenterFlex>
      </Flex>
      {visible && (
        <ReceiveModal
          visible={visible}
          status={status}
          data={data}
          confData={confData}
          onClose={() => setVisible(false)}
        />
      )}
      {visibleModal && (
        <MessageModel
          mask={visibleModal}
          model={visibleModal}
          title={t('温馨提示')}
          buttonShow={false}
          Contents={LoginAndRegisterModalContent}
          hideMaskClick={() => {
            setVisibleModal(false)
          }}
          hideClick={() => {
            setVisibleModal(false)
          }}
          style={{
            height: 'auto',
            width: '88%',
            background: 'none'
          }}
        />
      )}
    </Container>
  )
}

export default ReceiveEnvelope
