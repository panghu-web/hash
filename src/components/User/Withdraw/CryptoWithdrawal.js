import React, { useMemo, useEffect } from 'react'
import {
  Flex,
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Button,
  Img,
  Text
} from 'components/El'
import {
  CURRENCY_BALANCE,
  CURRENCY_C_FLOW_BALANCE,
  CURRENCY_UNIT,
  CURRENCY_MIN_WITHDRAW,
  CURRENCY_MAX_WITHDRAW
} from 'enum'
import useService from 'hooks/useService'
// import { useDispatch } from 'react-redux'
import { Field, Form, ErrorMessage } from 'formik'
import { FadingCircle } from 'styled-spinkit'
import { useDispatch, useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { TypeTab, AmountField, ErrorText } from './App'
import withData from 'hoc/withData'
import useCheckBinding from 'hooks/useCheckBinding'
import { withdrawHashSchema } from 'schema/cashier'
import { fetchWithdrawalsLimit, setResultData, setWithdrawalStatus } from 'slices/withdrawal'
import withHashWithdrawal from 'hoc/withHashWithdrawal'
import CurrencyIcon from 'components/CurrencyIcon'
import Icon from 'components/IconFont'
// import { setShowModal } from 'slices/ui'
import { TipsConfirm } from 'components/TipsConfirm'
import useSecurityLockTips from 'hooks/useSecurityLockTips'
import { SplitInputField } from 'components/FormField'
import { useFlowDataCondition } from 'hooks/useFlowDataCondition'
import useWithdrawalStatus from 'hooks/useWithdrawalStatus'
import { setShowModal } from 'slices/ui'

const WithdrawalForm = props => {
  const {
    min,
    user,
    w_type,
    values,
    handleSubmit,
    setFieldValue,
    validateForm,
    renderTabs,
    isSubmitting,
    isActived
  } = props
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { account, account_c, security } = user
  const is_dangerous = security?.is_dangerous
  const { currency } = useSelector(state => state.wallet)
  const { handleOpenBindingAddress } = useCheckBinding()
  const balance = account[CURRENCY_BALANCE[currency]] || 0
  const commissionBalance = account_c?.[CURRENCY_C_FLOW_BALANCE[currency]] || 0
  const currentBalance = w_type === 'balance' ? balance : commissionBalance
  const unit = CURRENCY_UNIT[currency]
  const current = 'USDT/TRC提现'

  const { isPassed } = useSecurityLockTips({ current })
  const isLimit = () => {
    if (values.amount < min) {
      Toast.fail(`最低提现额度为${min}${unit}`, 2)
      return false
    }
    return true
  }
  const { handleOpenServiceModel } = useService()
  const { isFlowDataCondition, flowData } = useFlowDataCondition()
  const { getHandleFee, feesData } = useWithdrawalStatus()

  useEffect(() => {
    if (!values.amount) return
    getHandleFee({ w_type, amount: values.amount })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [w_type, values.amount])
  
  return (
    <Form onSubmit={handleSubmit}>
      <StartFlex
        bg="#fff"
        style={{
          boxShadow: '0 0 10px 1px #eaf0ff',
          gap: '10px'
        }}
        borderRadius="8px"
        padding="10px"
        flexDirection="column"
        mt="10px"
      >
        {!isPassed && <TipsConfirm current={current} />}
        <TypeTab {...props} />
        {isPassed && (
          <>
            <StartFlex height="30px" color="#333" fontSize="12px">
              {values.w_type === 'balance' ? t('可提现余额') : t('可提现佣金')}
            </StartFlex>
            <CenterFlex style={{ position: 'relative' }}>
              <Field
                component={AmountField}
                placeholder={'0.00'}
                // number='cny'
                type="text"
                value={
                  values.w_type === 'balance' ? balance : commissionBalance
                }
                readOnly={true}
              />
              <CenterFlex
                width="auto"
                height="20px"
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px'
                }}
              >
                <CurrencyIcon type={currency} width="12px" />
                <Text
                  color="#575e71"
                  fontSize="12px"
                  fontWeight="600"
                  lineHeight="20px"
                  ml="4px"
                >
                  {CURRENCY_UNIT[currency]}
                </Text>
              </CenterFlex>
            </CenterFlex>

            <StartFlex height="30px" color="#333" fontSize="12px">
              {t('您的钱包地址')}
            </StartFlex>
            <StartFlex
              height="40px"
              bg="#f6f9fe"
              borderRadius="8px"
              padding="0 10px"
            >
              {user?.address ? (
                <Text color="#6476a0" fontSize="12px">
                  {user?.address}
                </Text>
              ) : (
                <BetweenFlex
                  onClick={() => {
                    // navigate('/user/set_address')
                    navigate('/user/accountForm')
                  }}
                >
                  <Text color="#ff3636" fontSize="14px">
                    {t('未绑定钱包地址')}
                  </Text>
                  <StartFlex width="auto">
                    <Text color="active" fontSize="14px" mr="2px">
                      {t('去添加')}
                    </Text>
                    <Icon
                      className={'icon-fanhui'}
                      color="active"
                      style={{ fontSize: '12px', transform: 'rotate(180deg)' }}
                    />
                  </StartFlex>
                </BetweenFlex>
              )}
            </StartFlex>

            <BetweenFlex height="30px" mt="8px">
              <StartFlex width="auto" height="auto">
                <Text color="#333" fontSize="12px" >{t('提现金额')}</Text>
              </StartFlex>
              <StartFlex
                color="active"
                fontSize="12px"
                width="auto"
                onClick={() => {
                  setFieldValue('amount', parseInt(currentBalance))
                }}
              >
                {t('全部提现')}
              </StartFlex>
            </BetweenFlex>
            <Flex flexDirection="column" height="auto" style={{ position: 'relative' }}>
              <Field
                name="amount"
                component={AmountField}
                placeholder={`${t('最低提现金额')}：${min} ${unit}`}
                type="number"
              />
              <ErrorMessage component={ErrorText} name={'amount'} />
              {feesData?.fee_rate_percent > 0 && (
                <Text color="#ff8f9d" fontSize="12px" lineHeight="20px" mt="4px" >{t(`本次提款超过24小时免费提款次数，需收取${feesData?.fee_rate_percent || 0}%的手续费`)}</Text>
              )}
            </Flex>
            <BetweenFlex margin="10px 0">
              <Text>{t('资金密码')}</Text>
              <Text
                color="#1890ff"
                fontSize="12px"
                onClick={() => navigate('/user/reset_wp')}
                style={{ cursor: 'pointer' }}
              >
                {t('忘记密码')}?
              </Text>
            </BetweenFlex>
            <SplitInputField />
            {/* 验证标签页 */}
            {renderTabs({
              customStyle: {
                margin: '5px 0'
              }
            })}
          </>
        )}
        <Text fontSize="11px" color="#575e71" lineHeight="20px">
          <Img
            src={require('assets/icons/tip.png')}
            width="10px"
            height="auto"
            mr="3px"
          />
          {t('最小提现金额为')}
          <Text fontSize="11px" color="active" lineHeight="20px">
            {min}
            {unit}
          </Text>
          {/* ，{t('单笔提现收取手续费')}0{unit}， */}
          {t('请确保您收款的协议与币种系统显示一致')}。
        </Text>
      </StartFlex>
      {/* <CenterFlex height="20px" mt="20px">
        <Text fontSize="12px" color="#575e71">
          {t('如需帮助，请')}
        </Text>
        <Text
          fontSize="12px"
          color="active"
          onClick={() => handleOpenServiceModel()}
        >
          {t('联系客服')}
        </Text>
      </CenterFlex> */}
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
          width="48%"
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
          width="48%"
          color="white"
          fontSize="14px"
          fontWeight="bold"
          type="submit"
          bg={isActived && isPassed ? 'active' : '#c5cee0'}
          disabled={!isActived}
          onClick={e => {
            e.preventDefault() // 阻止表单默认提交
            if (isSubmitting) return
            if (!isFlowDataCondition && w_type === 'balance') {
              dispatch(
                setShowModal({
                  type: 'Message',

                  extra: {
                    title: `当前打码量不足`,
                    maxWidth: '760px',
                    Custom: (
                      <CenterFlex height="auto">
                        <Text>
                          您的提现打码量
                          <Text color="active">{flowData?.flow}</Text>
                          ，当前打码量
                          <Text color="active">{flowData?.current_flow}</Text>
                          ，请先完成打码量
                        </Text>
                      </CenterFlex>
                    ),
                    onConfirm: a => {}
                  }
                })
              )
              return
            }
            validateForm().then(e => {
              const errorsText = Object.values(e).join(',')
              if (!isLimit()) return
              if (errorsText) {
                Toast.fail(errorsText, 2)
              } else if (is_dangerous) {
                handleOpenBindingAddress({ entrance: 'dangerous' }, () => {
                  handleSubmit()
                })
              } else {
                handleSubmit()
              }
            })
          }}
        >
          <CenterFlex
            bg={isActived ? 'active' : '#c5cee0'}
            height="40px"
            borderRadius="8px"
          >
            {isSubmitting ? (
              <>
                <CenterFlex width="18px" height="18px">
                  <FadingCircle size={16} color={'white'} />
                </CenterFlex>
                <Text fontSize="14px" color="white" ml="5px">
                  {t('提交中')}...
                </Text>
              </>
            ) : (
              <Text fontSize="14px" color={isActived ? 'white' : '#909fbb'}>
                {t('提现')}
              </Text>
            )}
          </CenterFlex>
        </Button>
      </CenterFlex>
    </Form>
  )
}

const WithdrawalCom = props => {
  const { w_type } = props
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { address_confirmed, securityBoundVerifiedList = [] } = useSelector(state => state.user)
  const withdrawal = useSelector(state => state.withdrawal)
  const { currency } = useSelector(state => state.wallet)
  const { handleOpenBindingAddress } = useCheckBinding()
  const min = withdrawal[CURRENCY_MIN_WITHDRAW[currency]] || 0
  const max = withdrawal[CURRENCY_MAX_WITHDRAW[currency]] || 0
  const Com = withHashWithdrawal({
    initialValues: {
      amount: '',
      w_type,
      currency: Number(currency),
      wp_password: ''
    },
    isControlTab: true,
    tabList: securityBoundVerifiedList.filter(i => i.value !== 'security'),
    validationSchema: () => withdrawHashSchema(min, max),
    onSuccess: ({data}) => {
       dispatch(setResultData(data))
       dispatch(setWithdrawalStatus('info'))
      // Toast.success('提款预计2小时内到账耐心等待', 2)
    },
    onError: ({ error, values, props }) => {
      if ([40034, 40035].includes(error?.code)) {
        const _extra = {
          entrance: 'withdrawal',
          noSecurityPassword: true,
          // withdrawal: true,
          wp_password: values?.wp_password
        }
        handleOpenBindingAddress({ ..._extra }, data => {
          if (address_confirmed) {
            Toast.success(t('验证成功, 请重新提交'), 2)
          } else {
            Toast.success(t('验证成功！'), 2)
          }
        })
      } else if (error?.code === 40057) {
        const _extra = {
          entrance: 'withdrawal',
          noSecurityPassword: true,
          withdrawal: true,
          wp_password: values?.wp_password
        }
        handleOpenBindingAddress({ ..._extra }, data => {
          if (address_confirmed) {
            Toast.success(t('验证成功, 请重新提交'), 2)
          } else {
            Toast.success(t('验证成功！'), 2)
          }
        })
      } else {
        Toast.fail(error?.message, 2)
      }
    }
  })(WithdrawalForm)
  return useMemo(() => {
    return <Com {...props} min={min} />
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [min, w_type])
}

export default withData({
  action: fetchWithdrawalsLimit,
  Loading: null
})(WithdrawalCom)
