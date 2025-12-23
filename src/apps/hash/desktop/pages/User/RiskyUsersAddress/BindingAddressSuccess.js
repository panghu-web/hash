import React, { useEffect, useRef, useMemo } from 'react'
import styled from 'styled-components'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { navigate, useLocation } from '@reach/router'
// import { Toast } from 'antd-mobile'
import { Flex, CenterFlex, Text, Img } from 'components/El'
import useTgGroup from 'hooks/useTgGroup'
import { fetchRedPacketOfficial } from 'slices/envelope'

const checkSuceessBg = require('assets/envelope/check_suceess_bg.png')
const sucessImg = require('assets/icons/success_icon.png')
const teamBtn = require('assets/envelope/team_btn.png')

const Mask = styled.div`
  width: 100%;
  height: 100%;
  max-width: 500px;
  position: fixed;
  top: 0;
  z-index: 10;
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
    height: 453px;
    background-image: url("${checkSuceessBg}");
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
`
const Button = styled(CenterFlex)`
  width: 174px;
  height: 48px;
  font-size: 24px;
  font-weight: 600;
  color: #bb0301;
  border-radius: 21.9px;
  box-shadow: inset 3px 2px 6.3px 0 rgba(255, 255, 255, 0.53),
    inset -13px -13px 9px 0 rgba(255, 255, 255, 0.27);
  border: solid 1px rgba(255, 255, 255, 0.04);
  background-image: linear-gradient(
    to right,
    rgba(255, 239, 191, 0.99),
    #fec05a
  );
`
const BindingAddressSuccess = props => {
  const { t } = useTranslation()
  const location = useLocation()
  const dispatch = useDispatch()
  const ref = useRef()
  const { gotoTgGroup } = useTgGroup()
  const entrance = location?.state?.entrance || ''
  const entranceMemo = useMemo(() => {
    if (
      ['google_authenticator', 'withdrawal', 'dangerous', 'register'].includes(
        entrance
      )
    ) {
      return '/user/home'
    } else if (['change_old_password', 'change_password'].includes(entrance)) {
      return '/user/safety'
    } else {
      return '/user/accountForm'
    }
  }, [entrance])
  useEffect(() => {
    dispatch(fetchRedPacketOfficial()).catch(console.warn)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <Mask ref={ref} visible={true}>
      <Container>
        <Flex width="auto" height="auto" mt="60px" ml="90px">
          <Img src={sucessImg} width="40px" height="40px" mb="10px" />
          <Flex flexDirection="column" height="auto" mt="5px" ml="10px">
            <Text color="#575e71" fontSize="12px">
              {t('验证通过并为您绑定地址')}
            </Text>
            <Flex height="auto" mt="5px">
              <Text color="#575e71" fontSize="12px">
                {t('您获得')}&nbsp;
              </Text>
              <CenterFlex
                width="16px"
                height="16px"
                bg="#bb0301"
                borderRadius="50%"
                color="#fff"
                fontSize="12px"
              >
                1
              </CenterFlex>
              <Text color="#575e71" fontSize="12px">
                &nbsp;{t('次领取红包机会')}
              </Text>
            </Flex>
          </Flex>
        </Flex>
        <Flex flexDirection="column" height="auto">
          <CenterFlex flexDirection="column" height="auto">
            <Text color="#343945" fontSize="20px" fontWeight="600">
              {t('加入红包群')}
            </Text>
            <Text color="#bb0301" fontSize="32px" fontWeight="600">
              {t('领取188红包')}
            </Text>
          </CenterFlex>

          <CenterFlex height="auto" mt="120px">
            <Button
              url={teamBtn}
              onClick={() => {
                gotoTgGroup()
                navigate(entranceMemo, {
                  state: { accountName: 'TRC20' },
                  replace: true
                })
              }}
            >
              <Text>{t('加入红包群')}</Text>
            </Button>
          </CenterFlex>

          <CenterFlex
            flexDirection="column"
            height="auto"
            mt="20px"
            onClick={() => {
              navigate(entranceMemo, {
                state: { accountName: 'TRC20' },
                replace: true
              })
            }}
          >
            <Text fontSize="16px" color="#fff">
              {t('暂不加入')}
            </Text>
          </CenterFlex>
        </Flex>
      </Container>
    </Mask>
  )
}

export default BindingAddressSuccess
