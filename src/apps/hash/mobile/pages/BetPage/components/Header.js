import React from 'react'
import styled from 'styled-components'
import IconFont from 'components/IconFont'
import { CenterFlex, StartFlex, Text, Img } from 'components/El'
import Wallet from 'components/Wallet'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'
import GameSwitch from './GameSwitch'
import { useSelector } from 'react-redux'

const HeaderBox = styled.div`
  position: fixed;
  top: 0;
  width: 100%;
  max-width: 500px;
  height: 44px;
  display: flex;
  flex-direction: row;
  box-sizing: border-box;
  justify-content: space-between;
  padding: 0 10px;
  z-index: 4;
  background: #fff;
`
export default props => {
  const {
    modelType = 'web',
    HTitle = GameSwitch,
    handleBack = () => {
      navigate('/')
    }
  } = props
  const { t } = useTranslation()
  const { isAuthenticated } = useSelector(state => state.user)
  return (
    <HeaderBox>
      <StartFlex width="auto">
        <IconFont
          className="icon-fanhui"
          style={{ fontSize: '14px' }}
          color={'#333'}
          mr="4px"
          onClick={handleBack}
        />
        <HTitle {...props} />
      </StartFlex>
      {modelType === 'web' ? (
        <StartFlex width="auto">
          {isAuthenticated ? <Wallet /> : null}
          <CenterFlex
            bg="#24b3a2"
            height="24px"
            width="auto"
            borderRadius="12px"
            padding="0 6px"
            ml="5px"
            onClick={() => {
              navigate('/user/recharge')
            }}
          >
            <Img
              src={require('assets/icons/head2.svg')}
              width="14px"
              height="auto"
            />
            <Text color="white" fontSize="14px" ml="4px">
              {t('充值')}
            </Text>
          </CenterFlex>
        </StartFlex>
      ) : (
        <StartFlex width="auto">
          <CenterFlex
            bg="#24b3a2"
            height="24px"
            width="94px"
            borderRadius="12px"
            onClick={() => {
              navigate('/exchange')
            }}
          >
            <Img
              src={require('assets/icons/head1.svg')}
              width="14px"
              height="auto"
            />
            <Text color="white" fontSize="14px" ml="4px">
              {t('货币兑换')}
            </Text>
          </CenterFlex>
        </StartFlex>
      )}
    </HeaderBox>
  )
}
