import React, { useState, useEffect, Fragment } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Field } from 'formik'
import { useSelector, useDispatch } from 'react-redux'
import { useLocation, navigate } from '@reach/router'
import { parse } from 'query-string'
import withField from 'hoc/withField'
import withIconField from 'hoc/withIconField'
import { CenterFlex, Text, Flex, BetweenFlex } from 'components/El'
import CurrencyTab from 'components/CurrencyTab'
import { fetchWithdrawalsFlow, setWithdrawalStatus } from 'slices/withdrawal'
import CryptoWithdrawal from './CryptoWithdrawal'
import FiatWithdrawal from './FiatWithdrawal'
import UserHeader from '../../../components/desktop/UserHeader'
import UserPageLayout from '../../../components/desktop/UserPageLayout'
import StatusWithdrawal from './components/StatusWithdrawal'
import WaitingWithdrawalHeader from './components/WaitingWithdrawalHeader'

const List = styled(BetweenFlex)`
  height: 38px;
`
const Item = styled(CenterFlex)`
  position: relative;
  width: 48%;
  height: 38px;
  /* margin-right: 12px; */
  font-size: 14px;
  color: ${props => props.color};
  font-weight: ${props => props.weight};
  border-radius: 8px;
  border-width: 1px;
  border-style: solid;
  border-color: ${props => props.bcolor};
  background-color: ${props => props.bgcolor};
  overflow: hidden;
  cursor: pointer;
  &.active {
    &:before {
      content: '';
      position: absolute;
      right: 0;
      bottom: 0;
      width: 0;
      height: 0;
      border-bottom: 20px solid #4080ff;
      border-left: 20px solid transparent;
    }
    &:after {
      content: '';
      position: absolute;
      right: 1px;
      bottom: 6px;
      width: 8px;
      height: 4px;
      border: 1px solid #fff;
      border-top: none;
      border-right: none;
      transform: rotate(-55deg);
      background-color: transparent;
      z-index: 9;
    }
  }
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

export const TypeTab = props => {
  const { t } = useTranslation()
  const { w_type, setWType, setFieldValue } = props
  const data = [
    {
      label: '余额提现',
      value: 'balance'
    },
    {
      label: '佣金提现',
      value: 'c_flow'
    }
  ]
  return (
    <Fragment>
      {/* <StartFlex color="#333" fontSize="12px" height="36px">
        {t('选择提现类型')}
      </StartFlex> */}
      <List>
        {data.map((s, i) => {
          const active = s.value === w_type
          return (
            <Item
              key={i}
              className={active ? 'active' : ''}
              weight={active ? 600 : 400}
              color={active ? 'active' : '#575e71'}
              bgcolor={active ? '#e1f1ff' : '#f6f9fe'}
              bcolor={active ? '#4080ff' : '#e7ebf9'}
              onClick={() => {
                setWType(s.value)
                setFieldValue('w_type', s.value)
              }}
            >
              {t(s.label)}
            </Item>
          )
        })}
      </List>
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
  const dispatch = useDispatch()
  const { currency } = useSelector(state => state.wallet)
  const { withdrawalStatus } = useSelector(state => state.withdrawal)
  const Component = map[currency]
  const location = useLocation()
  const { tab = 'balance' } = parse(location.search)
  const [w_type, setWType] = useState(tab)
  useEffect(() => {
    dispatch(fetchWithdrawalsFlow(currency)).catch(console.warn)
  }, [dispatch, currency])
  return (
    <UserPageLayout>
      <UserHeader
        title={<WaitingWithdrawalHeader title="提现专区" />}
        right={
          <Text
            color="active"
            fontSize="12px"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              navigate(
                `/user/fund_details?tabIndex=withdrawal&subTab=${w_type}`
              )
            }}
          >
            提现记录
          </Text>
        }
      />
      <CurrencyTab
        customStyle={{
          padding: '10px 0',
          cursor: 'pointer'
        }}
        onChange={() => dispatch(setWithdrawalStatus('form'))}
      />
      <Flex height="auto" flexDirection="column" width="500px" margin="0 auto">
        {withdrawalStatus === 'info' && (
          <>
            <StatusWithdrawal />
          </>
        )}
        {withdrawalStatus === 'form' && (
          <Component w_type={w_type} setWType={setWType} />
        )}
      </Flex>
    </UserPageLayout>
  )
}
