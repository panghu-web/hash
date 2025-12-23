import React from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'
import { Flex, CenterFlex, Text, Img } from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'
import Countup from 'components/Countup'
import { setLocalCache } from 'utils'
import useTgGroup from 'hooks/useTgGroup'
import useStartBehavior from 'hooks/useStartBehavior'

const receiveModalBg = require('assets/envelope/receive_modal_bg.png')
const receiveBtn = require('assets/envelope/receive_btn.png')
const sucessImg = require('assets/envelope/sucess.png')
const failImg = require('assets/envelope/fail.png')
const failIcon = require('assets/envelope/fail_icon.png')
const siteBtn = require('assets/envelope/site_btn.png')
const teamBtn = require('assets/envelope/team_btn.png')
const teleIcon = require('assets/envelope/tele_icon.png')

const Mask = styled.div`
  width: 100%;
  height: 100%;
  max-width: 500px;
  position: fixed;
  top: 0;
  z-index: 10;
  display: ${props => (props.visible ? 'flex' : 'none')};
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  background: rgba(0, 0, 0, 0.75);
  animation: show 0.3s ease-in-out;
  @keyframes show {
    from {
      background: rgba(0, 0, 0, 0);
    }
    to {
      background: rgba(0, 0, 0, 0.6);
    }
  }
`

const Container = styled.div`
    width: 100%;
    height: 433px;
    background-image: url("${receiveModalBg}");
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
`
const NumberText = styled(CenterFlex)`
  font-family: D-DIN-PRO;
  font-size: 48px;
  font-weight: 600;
  color: #ff3636;
  margin-top: 12px;
`

const Button = styled(CenterFlex)`
    width: ${({ width }) => width || '184px'};
    height: 40px;
    max-width: 200px;
    font-size: 16px;
    font-weight: 600;
    color: ${({ color }) => color || '#a2361f'};
    background-image: url("${({ url }) => url}");
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    overflow: hidden;
`

const PrizeNumber = ({ id }) => {
  return <NumberText id={id}></NumberText>
}

const ReceiveModal = ({ visible, status, data, confData, onClose }) => {
  const { t } = useTranslation()
  const { isAuthenticated } = useSelector(state => state.user)
  const { gotoTgGroup, red_envelope_center } = useTgGroup()
  const { startLogin } = useStartBehavior()
  return (
    <Mask visible={visible}>
      <Container>
        <Flex flexDirection="column" height="auto">
          <CenterFlex flexDirection="column" height="auto" mt="-60px">
            <Img
              width="291px"
              height="70px"
              src={status === 'success' ? sucessImg : failImg}
            />
          </CenterFlex>
          {status === 'success' ? (
            <>
              <CenterFlex flexDirection="column" height="auto" mt="80px">
                <Text color="#944433" fontSize="18px">
                  {t('恭喜您！成功领取')}
                </Text>
                <Countup
                  name={`EnvelopeList-1050-receive`}
                  end={data.amount || 0}
                  Component={PrizeNumber}
                ></Countup>
              </CenterFlex>
              <CenterFlex height="auto" mt="12px">
                <CurrencyIcon type={data.currency} width="20px" height="20px" />
                <Text color="#575e71" fontSize="20px" fontWeight="600" ml="5px">
                  {CURRENCY_UNIT[data.currency]}
                </Text>
              </CenterFlex>
            </>
          ) : (
            <CenterFlex flexDirection="column" height="auto" mt="80px">
              <Img width="123px" height="84px" src={failIcon} />
              <Text
                width="198px"
                mt="15px"
                color="#575e71"
                fontSize="18px"
                style={{ textAlign: 'center', lineHeight: 1.334 }}
              >
                {t('很抱歉！该红包全部金额已经被领取')}
              </Text>
            </CenterFlex>
          )}

          {status === 'success' ? (
            <CenterFlex flexDirection="column" height="auto" mt="82px">
              <Button
                width={'50%'}
                url={receiveBtn}
                onClick={() => {
                  onClose()
                  if (isAuthenticated) {
                    navigate('/', {
                      replace: true
                    })
                  } else {
                    setLocalCache('red_packet', data)
                    if (data.link) {
                      window.location.href = data.link
                    } else {
                      startLogin()
                    }
                  }
                }}
              >
                {t('立即使用')}
              </Button>
            </CenterFlex>
          ) : (
            <CenterFlex height="auto" mt="70px">
              <Button
                width={'116px'}
                url={siteBtn}
                color={'#575e71'}
                mx="6px"
                onClick={() => {
                  onClose()
                  navigate('/', { replace: true })
                }}
              >
                {t('前往官网')}
              </Button>
              {red_envelope_center && (
                <Button
                  width={'116px'}
                  url={teamBtn}
                  mx="6px"
                  onClick={() => {
                    onClose()
                    gotoTgGroup()
                  }}
                >
                  <Img width="18px" height="18px" src={teleIcon} />
                  <Text>{t('加入红包群')}</Text>
                </Button>
              )}
            </CenterFlex>
          )}

          <CenterFlex flexDirection="column" height="auto" mt="10px">
            <Text fontSize="14px" color="#fff">
              {status === 'success'
                ? t('快去使用吧！')
                : red_envelope_center
                ? t('进Telegram红包群，每天可领取巨额红包')
                : ''}
            </Text>
          </CenterFlex>
        </Flex>
      </Container>
    </Mask>
  )
}

export default ReceiveModal
