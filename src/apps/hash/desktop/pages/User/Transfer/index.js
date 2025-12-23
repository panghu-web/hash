import React, { useState, useMemo } from 'react'
import styled from 'styled-components'
import {
  Flex,
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Button,
  Text
} from 'components/El'
import { CURRENCY_UNIT, CURRENCY_C_FLOW_BALANCE } from 'enum'
import withTransfer from 'hoc/withTransfer'
// import withField from 'hoc/withField'
import withIconField from 'hoc/withIconField'
import { Field, Form, ErrorMessage } from 'formik'
import { cToBalanceSchema } from 'schema/cashier'
import { profile } from 'slices/user'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { Toast } from 'antd-mobile'
import withData from 'hoc/withData'
import { useTranslation } from 'react-i18next'
import MessageModel from 'components/MessageModel'
import CurrencyTab from 'components/CurrencyTab'
import CurrencyIcon from 'components/CurrencyIcon'
import UserPageLayout from 'apps/hash/desktop/components/desktop/UserPageLayout'
import UserHeader from 'apps/hash/desktop/components/desktop/UserHeader'

// const Layout = styled.div`
//   position: relative;
//   min-height: 100vh;
//   box-sizing: border-box;
//   width: 100%;
//   padding: 44px 0 60px;
//   overflow: hidden;
//   background: #f6f9fe;
// `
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
  &::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
  &:focus {
    color: ${p => p.theme.colors.active};
    border: 1px solid ${p => p.theme.colors.active};
  }
`
const ErrorText = styled.div`
  color: red;
  position: absolute;
  bottom: -14px;
  left: 10px;
  font-size: 12px;
`
const TextIconField = withIconField(Amount)

const TransferTipModalContent = ({ hideMaskClick, sureFn }) => {
  const { t } = useTranslation()
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <StartFlex height="auto">
        <Text color="#575e71" fontSize="14px">
          {t('转为游戏余额，需要一倍流水方可提现，是否转为游戏余额')}？
        </Text>
      </StartFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            hideMaskClick()
          }}
        >
          {t('取消')}
        </CenterFlex>
        <CenterFlex
          color="white"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            hideMaskClick()
            sureFn()
          }}
        >
          {t('确定')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
const CToBalanceFormCom = ({
  handleSubmit,
  setFieldValue,
  errors,
  user,
  values,
  validateForm,
  ...props
}) => {
  const { t } = useTranslation()
  const { account_c, two_factor_auth } = user
  const { currency } = useSelector(state => state.wallet)
  const commissionBalance =
    account_c?.[CURRENCY_C_FLOW_BALANCE[currency]] || '0.00'
  const enabled_google = two_factor_auth?.two_factor_auth || false
  const [tipVisible, setTipVisible] = useState(false)
  const active = enabled_google
    ? !!values.amount && !!values.wp_password && !!values.google_code
    : !!values.amount && !!values.wp_password
  const handleClickSubmitBtn = () => {
    if (!active) return
    validateForm().then(e => {
      const errorsText = Object.values(e).join(',')
      if (errorsText) {
        Toast.fail(errorsText, 2)
      } else {
        !tipVisible && setTipVisible(true)
      }
    })
  }
  return (
    <Form onSubmit={handleSubmit}>
      <StartFlex
        bg="#fff"
        // boxShadow="0 0 12px 0 #cfdff0"
        borderRadius="8px"
        padding="10px"
        flexDirection="column"
        mt="10px"
      >
        {tipVisible && (
          <MessageModel
            mask={tipVisible}
            model={tipVisible}
            title={t('温馨提示1')}
            buttonShow={false}
            Contents={TransferTipModalContent}
            hideMaskClick={() => {
              setTipVisible(false)
            }}
            hideClick={() => {
              setTipVisible(false)
            }}
            sureFn={() => {
              handleSubmit()
            }}
            style={{
              height: 'auto',
              width: '80%',
              background: 'none'
            }}
          />
        )}
        <BetweenFlex height="28px">
          <StartFlex width="auto">
            <Text fontSize="12px" color="#909fbb">
              {t('当前可转游戏')}
              {CURRENCY_UNIT[currency]}
              {t('余额')}
            </Text>
          </StartFlex>
        </BetweenFlex>
        <StartFlex
          alignItems="flex-start"
          flexDirection="column"
          height="auto"
          borderBottom="1px solid #e7ebf9"
          pb="10px"
        >
          <StartFlex height="20px">
            <CurrencyIcon type={currency} />
            <Text color="#575e71" fontSize="16px" ml="4px">
              {commissionBalance}
            </Text>
          </StartFlex>
        </StartFlex>
        <BetweenFlex height="30px" mt="5px">
          <Text color="#575e71" fontSize="12px">
            {t('转入数量')}
          </Text>
          <Text
            color="active"
            fontSize="12px"
            onClick={() => {
              setFieldValue('amount', parseInt(commissionBalance))
            }}
          >
            {t('全部转为游戏余额')}
          </Text>
        </BetweenFlex>
        <CenterFlex style={{ position: 'relative' }}>
          <Field
            name="amount"
            component={TextIconField}
            placeholder={t('请输入您的转入数量')}
            type="number"
          />
          <ErrorMessage component={ErrorText} name={'amount'} />
        </CenterFlex>
        <BetweenFlex height="30px" mt="5px">
          <Text color="#575e71" fontSize="12px">
            {t('资金密码')}
          </Text>
          <Text
            color="active"
            fontSize="12px"
            onClick={() => {
              navigate('/user/reset_wp')
            }}
          >
            {t('忘记密码')}？
          </Text>
        </BetweenFlex>
        <CenterFlex style={{ position: 'relative' }}>
          <Field
            name="wp_password"
            component={TextIconField}
            placeholder={t('请输入您的资金密码')}
            type="password"
          />
          <ErrorMessage component={ErrorText} name={'wp_password'} />
        </CenterFlex>
        {two_factor_auth?.enabled_google && (
          <>
            <Flex color="#575e71" fontSize="12px" mb="10px" mt="15px">
              {t('谷歌验证码')}
            </Flex>
            <CenterFlex style={{ position: 'relative' }}>
              <Field
                name="google_code"
                component={TextIconField}
                placeholder={'请输入谷歌验证码'}
                type="text"
                icon="copy"
                onPaste={text => setFieldValue('google_code', text)}
              />
              <ErrorMessage component={ErrorText} name={'google_code'} />
            </CenterFlex>
          </>
        )}
        <CenterFlex
          bg={active ? 'active' : '#c5cee0'}
          height="40px"
          borderRadius="8px"
          flexDirection="column"
          mt="15px"
        >
          <Button
            color={active ? '#fff' : '#909fbb'}
            fontSize="14px"
            fontWeight="bold"
            type="button"
            onClick={handleClickSubmitBtn}
          >
            {t('转账')}
          </Button>
        </CenterFlex>
      </StartFlex>
    </Form>
  )
}

const CToBalanceCom = ({ hideClick }) => {
  const { account_c } = useSelector(state => state.user)
  const { currency } = useSelector(state => state.wallet)
  const max = account_c?.[CURRENCY_C_FLOW_BALANCE[currency]] || '0.00'
  const Com = withTransfer({
    next: 'cToBalance',
    initialValues: {
      amount: '',
      wp_password: '',
      currency: Number(currency)
    },
    validationSchema: () => cToBalanceSchema({ max }),
    onSuccess: ({ data, props }) => {
      Toast.success(data?.message, 2)
      hideClick()
    },
    onError: ({ error }) => {
      Toast.fail(error?.message, 2)
    }
  })(CToBalanceFormCom)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => <Com />, [currency])
}

const CToBalance = withData({
  action: profile,
  Loading: null
})(CToBalanceCom)

const GameBalance = ({ hideClick = () => {} }) => {
  const { t } = useTranslation()
  return (
    <UserPageLayout>
      <UserHeader title={t('佣金转余额')} borderBottom="1px solid #e7ebf9" />
      <div style={{ width: '100%', maxWidth: '500px', margin: '10px auto' }}>
        <CurrencyTab
          customStyle={{
            position: 'relative',
            top: '0',
            maxWidth: 'auto',
            left: '0',
            transform: '0',
            zIndex: 2,
            height: '44px',
            background: '#fff',
            padding: '0 10px 5px',
            cursor: 'pointer'
          }}
        />
        <div style={{ padding: '0 10px', boxSizing: 'border-box' }}>
          <CToBalance hideClick={hideClick} />
        </div>
      </div>
    </UserPageLayout>
  )
}
export default GameBalance
