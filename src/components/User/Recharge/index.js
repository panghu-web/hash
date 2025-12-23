import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Header } from 'components/Header'
import { CenterFlex } from 'components/El'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import CurrencyTab from 'components/CurrencyTab'
import FiatRefactor from './FiatRefactor/index'
import Crypto from './Crypto'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 88px 10px 60px;
  overflow: hidden;
  background: #f3f6fe;
`
const RechargeMap = {
  0: Crypto,
  1: Crypto,
  3: FiatRefactor,
  4: Crypto,
  5: Crypto
}

export default () => {
  const { t } = useTranslation()
  const { currency } = useSelector(state => state.wallet)
  const Recharge = RechargeMap[currency || 0]
  return (
    <Layout>
      <Header
        title={t('充值')}
        bgc={'white'}
        handleClick={() => {
          navigate('/')
        }}
        right={
          <CenterFlex
            width="auto"
            height="24px"
            color="active"
            fontSize="12px"
            onClick={() => {
              navigate('/user/fund_details?tabIndex=withdrawal')
            }}
          >
            {t('充值记录')}
          </CenterFlex>
        }
      />
      <CurrencyTab />
      <Recharge />
    </Layout>
  )
}
