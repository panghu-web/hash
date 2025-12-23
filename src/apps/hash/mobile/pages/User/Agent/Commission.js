import React from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import { CURRENCY_C_FLOW_BALANCE } from 'enum'
import useCheckBinding from 'hooks/useCheckBinding'
import CurrencyIcon from 'components/CurrencyIcon'

const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  padding: 10px 10px 40px;
`
const Buttons = styled(CenterFlex)`
  width: 31%;
  height: 40px;
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  background-image: linear-gradient(to bottom, #f66 50%, #d43030);
`
const My = () => {
  const { t } = useTranslation()
  const { account_c } = useSelector(state => state.user)
  const {
    handleCheckBindingDangerous,
    handleCheckBindingWpDangerous
  } = useCheckBinding()

  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      bg="#fff"
      padding="10px 15px"
      borderRadius="8px"
      mt="10px"
    >
      <BetweenFlex height="auto">
        <StartFlex width="auto">
          <Text color="#909fbb" fontSize="14px" mr="3px">
            {t('可领佣金')}
          </Text>
        </StartFlex>
        <StartFlex
          width="auto"
          onClick={() => {
            navigate('/user/fund_details?tabIndex=withdrawal')
          }}
        >
          <Text color="active" fontSize="14px" mr="4px">
            {t('提现明细')}
          </Text>
          <Img
            src={require('assets/agent/arrow_right.png')}
            width="6px"
            height="auto"
          />
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex height="46px" mt={'10px'}>
        <CenterFlex flexDirection={'column'} mt={'10px'}>
          <Text
            color="#575e71"
            fontSize="14px"
            style={{ textAlign: 'center', width: '100%', fontWeight: 'bold' }}
          >
            {account_c?.[CURRENCY_C_FLOW_BALANCE['0']] || '0.00'}
          </Text>
          <CenterFlex>
            <CurrencyIcon
              style={{ marginRight: '5px' }}
              type={'USDT'}
              width="14px"
            />{' '}
            <Text color={'#909fbb'}>USDT</Text>
          </CenterFlex>
        </CenterFlex>

        <CenterFlex flexDirection={'column'}>
          <Text
            color="#575e71"
            fontSize="14px"
            style={{ textAlign: 'center', width: '100%' }}
          >
            {account_c?.[CURRENCY_C_FLOW_BALANCE['1']] || '0.00'}
          </Text>
          <CenterFlex>
            <CurrencyIcon
              style={{ marginRight: '5px' }}
              type={'TRX'}
              width="14px"
            />
            <Text color={'#909fbb'}>TRX</Text>
          </CenterFlex>
        </CenterFlex>

        <CenterFlex flexDirection={'column'}>
          <Text
            color="#575e71"
            fontSize="14px"
            style={{ textAlign: 'center', width: '100%' }}
          >
            {account_c?.[CURRENCY_C_FLOW_BALANCE['3']] || '0.00'}
          </Text>
          <CenterFlex>
            <CurrencyIcon
              style={{ marginRight: '5px' }}
              type={'CNY'}
              width="14px"
            />
            <Text color={'#909fbb'}>CNY</Text>
          </CenterFlex>
        </CenterFlex>
      </BetweenFlex>
      <BetweenFlex height="auto" mt="5px">
        <CenterFlex
          width="31%"
          height="40px"
          bg="#24b3a2"
          color="white"
          fontSize="14px"
          borderRadius="8px"
          onClick={() => {
            handleCheckBindingWpDangerous(() => {
              navigate('/user/transfer')
            })
          }}
        >
          {t('转为游戏余额')}
        </CenterFlex>
        <CenterFlex
          width="31%"
          height="40px"
          bg="active"
          color="white"
          fontSize="14px"
          borderRadius="8px"
          onClick={() => {
            handleCheckBindingDangerous(() => {
              navigate('/user/withdraw?tab=c_flow')
            })
          }}
        >
          {t('提现至钱包')}
        </CenterFlex>
        <Buttons
          onClick={() => {
            navigate('/user/flow')
          }}
        >
          {t('兑换')}
        </Buttons>
      </BetweenFlex>
    </StartFlex>
  )
}
const MyCommission = () => {
  return (
    <Layout>
      <My />
    </Layout>
  )
}
export default MyCommission
