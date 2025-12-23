import React, { useState, useEffect, Fragment } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Field } from 'formik'
import { useSelector, useDispatch } from 'react-redux'
import { useLocation, navigate } from '@reach/router'
import { parse } from 'query-string'
import withField from 'hoc/withField'
import withIconField from 'hoc/withIconField'
import useService from 'hooks/useService'
import { BetweenFlex, CenterFlex, Text, Button } from 'components/El'
import { Header } from 'components/Header'
import CurrencyTab from 'components/CurrencyTab'
import Select from 'components/Select'
import { fetchWithdrawalsFlow, setWithdrawalStatus } from 'slices/withdrawal'
import CryptoWithdrawal from './CryptoWithdrawal'
import FiatWithdrawal from './FiatWithdrawal'
import { CURRENCY_BALANCE, CURRENCY_C_FLOW_BALANCE } from 'enum'
import { addZero } from 'utils'
import CurrencyIcon from 'components/CurrencyIcon'
import StatusWithdrawal from './components/StatusWithdrawal'
import WaitingWithdrawalHeader from './components/WaitingWithdrawalHeader'
import Icon from 'components/IconFont'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  width: 100%;
  padding: 44px 0 60px;
  overflow: hidden;
  background: #f6f9fe;
`

const Amount = styled(Field)`
  border: 1px solid #e7ebf9;
  background: #f6f9fe;
  height: 40px;
  width: 100%;
  border-radius: 8px;
  padding: 0 10px;
  box-sizing: border-box;
  font-size: 12px;
  color: #333;
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
`
export const ErrorText = styled.div`
  color: #ff8f9d;
  position: absolute;
  bottom: -16px;
  left: 0px;
  font-size: 12px;
  width: 100%;
`
export const AmountField = withField(Amount)
export const TextIconField = withIconField(Amount)

const FooterButtons = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { handleOpenServiceModel } = useService()
  return (
    <CenterFlex
      height="60px"
      bg="#fff"
      boxShadow="0 0 12px 0 #cfdff0"
      padding="0 10px"
      style={{
        position: 'fixed',
        bottom: 0,
        maxWidth: '500px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 4
      }}
    >
      <Button
        height="40px"
        width={'48%'}
        borderRadius="8px"
        mr="10px"
        bg="#e1f1ff"
        onClick={() => handleOpenServiceModel()}
      >
        <Icon className={'icon-kefu'} color="active" />
        <Text color="active" fontSize="14px" ml="4px">
          {t('联系客服')}
        </Text>
      </Button>
      <Button
        width={'48%'}
        color="white"
        fontSize="14px"
        fontWeight="bold"
        bg="active"
        onClick={() => {
          dispatch(setWithdrawalStatus('form'))
        }}
      >
        {t('继续提现')}
      </Button>
    </CenterFlex>
  )
}

export const TypeTab = props => {
  const { t } = useTranslation()
  const { w_type, setWType, setFieldValue } = props
  const { account, account_c } = useSelector(state => state.user)
  const { currency } = useSelector(state => state.wallet)

  const data = [
    {
      label: '余额',
      value: 'balance',
      balance: account?.[CURRENCY_BALANCE?.[currency]] || 0
    },
    {
      label: '佣金',
      value: 'c_flow',
      balance: account_c?.[CURRENCY_C_FLOW_BALANCE?.[currency]] || 0
    }
  ]

  const handleChange = value => {
    setWType(value)
    setFieldValue('w_type', value)
  }

  return (
    <Fragment>
      <Select
        options={data.map(item => ({
          label: t(item.label),
          value: item.value,
          blance: addZero(item.balance)
        }))}
        value={w_type}
        onChange={handleChange}
        placeholder={t('选择提现类型')}
        renderItem={option => (
          <BetweenFlex pr="10px">
            <Text>{option.label}</Text>
            <CenterFlex width="auto" style={{ gap: '4px' }}>
              <CurrencyIcon currency={currency} />
              <Text color="active">{option.blance || 0}</Text>
            </CenterFlex>
          </BetweenFlex>
        )}
      />
    </Fragment>
  )
}

const map = {
  0: CryptoWithdrawal,
  1: CryptoWithdrawal,
  3: FiatWithdrawal,
  4: FiatWithdrawal,
  5: FiatWithdrawal
}

export default () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { withdrawalStatus } = useSelector(state => state.withdrawal)
  const { currency } = useSelector(state => state.wallet)
  const Component = map[currency]
  const location = useLocation()
  const { tab = 'balance' } = parse(location.search)
  const [w_type, setWType] = useState(tab)

  useEffect(() => {
    dispatch(fetchWithdrawalsFlow(currency)).catch(console.warn)
  }, [dispatch, currency])
  return (
    <Layout>
      <Header
        title={`${t('提现')}`}
        right={
          <CenterFlex
            width="auto"
            height="26px"
            onClick={() => {
              navigate(
                `/user/fund_details?tabIndex=withdrawal&subTab=${w_type}`
              )
            }}
          >
            <Text fontSize="12px" color="active">
              {t('提现记录')}
            </Text>
          </CenterFlex>
        }
      />
      <CurrencyTab onChange={() => dispatch(setWithdrawalStatus('form'))} />
      <CenterFlex height="45px" />

      {withdrawalStatus === 'info' && (
        <div style={{ padding: '0 10px', boxSizing: 'border-box' }}>
          <StatusWithdrawal />
          <FooterButtons />
        </div>
      )}
      {withdrawalStatus === 'form' && (
        <>
          <WaitingWithdrawalHeader />
          <div style={{ padding: '0 10px', boxSizing: 'border-box' }}>
            <Component w_type={w_type} setWType={setWType} />
          </div>
        </>
      )}
    </Layout>
  )
}
