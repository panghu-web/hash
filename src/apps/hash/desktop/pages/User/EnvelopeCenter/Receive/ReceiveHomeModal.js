import React, { useRef } from 'react'
import styled from 'styled-components'
// import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'
import { domToPng } from 'modern-screenshot'
import { Toast } from 'antd-mobile'
import { Flex, CenterFlex, BetweenFlex, Text, Img } from 'components/El'
import { CURRENCY_UNIT } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'
import Countup from 'components/Countup'
import { downloadImage, hasMobile } from 'utils'
import useTgGroup from 'hooks/useTgGroup'

const receiveModalBg = require('assets/envelope/receive_modal_bg.png')
const sucessImg = require('assets/envelope/sucess.png')
const failImg = require('assets/envelope/fail.png')
const failIcon = require('assets/envelope/fail_icon.png')
const siteBtn = require('assets/envelope/site_btn.png')
const shareBtn = require('assets/envelope/share_btn.gif')
const teamBtn = require('assets/envelope/team_btn.png')
const teleIcon = require('assets/envelope/tele_icon.png')

const Mask = styled.div`
  width: 100%;
  height: 100%;
  /* max-width: 500px; */
  position: fixed;
  top: 0;
  z-index: 30;
  display: ${props => (props.visible ? 'flex' : 'none')};
  flex-wrap: wrap;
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
    position: relative;
    width: 100%;
    height: 433px;
    max-width: 500px;
    margin: 0 auto;
    background-image: url("${receiveModalBg}");
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
`
const ContainerTotal = styled(BetweenFlex)`
  position: absolute;
  left: 0;
  bottom: -80px;
  width: 100%;
  height: auto;
`
const NumberText = styled(CenterFlex)`
  font-family: 'D-DIN-PRO';
  font-size: 48px;
  font-weight: 600;
  color: #ff3636;
  margin-top: 12px;
`

const NumberDesc = styled(CenterFlex)`
  font-size: 14px;
  color: #4080ff;
`

const Button = styled(CenterFlex)`
    width: ${({ width }) => width || '184px'};
    max-width: 200px;
    height: 40px;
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

const NumberView = ({ id }) => {
  return <NumberDesc id={id}></NumberDesc>
}

const ReceiveHomeModal = ({ data, confData, visible, status, onClose }) => {
  const { t } = useTranslation()
  const ref = useRef()
  const { gotoTgGroup, red_envelope_center } = useTgGroup()
  return (
    <Mask ref={ref} visible={visible}>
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
                  name={`EnvelopeList-999-receive`}
                  end={data.amount}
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
            <CenterFlex height="auto" mt="100px">
              <Button
                width={'116px'}
                url={shareBtn}
                color={'#575e71'}
                mx="6px"
                onClick={() => {
                  const isMobile = hasMobile()
                  if (isMobile) {
                    domToPng(ref.current, { quality: 1, pixelRatio: 1 })
                      .then(dataUrl => {
                        downloadImage(
                          dataUrl,
                          `红包封面${Math.floor(Math.random() * 10) + 1}.png`
                        )
                        Toast.success(
                          '图片保存成功，赶紧去分享的您的运气！',
                          1.5
                        )
                      })
                      .catch(console.warn)
                  } else {
                    Toast.fail('PC上请使用电脑截图去分享', 2)
                  }
                }}
              >
                {t('立即分享')}
              </Button>
              <Button width={'116px'} url={teamBtn} mx="6px" onClick={onClose}>
                <Text>{t('立即使用')}</Text>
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
        {status === 'success' && (
          <ContainerTotal>
            <BetweenFlex
              flexDirection="column"
              bg="#fff"
              mx="30px"
              style={{
                borderRadius: 8,
                paddingBottom: 8
              }}
            >
              <CenterFlex my="8px">
                <Text color="#a2361f" fontSize="18px">
                  累计领取
                </Text>
              </CenterFlex>
              <BetweenFlex>
                <CenterFlex
                  flexDirection="column"
                  borderRight="1px solid #e7ebf9"
                >
                  <CenterFlex height="auto" mb="5px">
                    <CurrencyIcon type={0} width="14px" height="14px" />
                    <Text color="#575e71" fontSize="14px" ml="5px">
                      {CURRENCY_UNIT[0]}
                    </Text>
                  </CenterFlex>
                  <Countup
                    name={`USDT-888-receive`}
                    end={data.total_amount || 0}
                    Component={NumberView}
                  ></Countup>
                </CenterFlex>
                <CenterFlex
                  flexDirection="column"
                  borderRight="1px solid #e7ebf9"
                >
                  <CenterFlex height="auto" mb="5px">
                    <CurrencyIcon type={1} width="14px" height="14px" />
                    <Text color="#575e71" fontSize="14px" ml="5px">
                      {CURRENCY_UNIT[1]}
                    </Text>
                  </CenterFlex>
                  <Countup
                    name={`TRX-888-receive`}
                    end={data.total_amount_trx}
                    Component={NumberView}
                  ></Countup>
                </CenterFlex>
                <CenterFlex flexDirection="column">
                  <CenterFlex height="auto" mb="5px">
                    <CurrencyIcon type={3} width="14px" height="14px" />
                    <Text color="#575e71" fontSize="14px" ml="5px">
                      {CURRENCY_UNIT[3]}
                    </Text>
                  </CenterFlex>
                  <Countup
                    name={`CNY-888-receive`}
                    end={data.total_amount_cny}
                    Component={NumberView}
                  ></Countup>
                </CenterFlex>
              </BetweenFlex>
            </BetweenFlex>
          </ContainerTotal>
        )}
      </Container>
    </Mask>
  )
}

export default ReceiveHomeModal
