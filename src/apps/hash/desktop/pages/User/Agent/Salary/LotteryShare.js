import React, { useCallback, useEffect, useState, useRef, useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Toast } from 'antd-mobile'
import {
  CenterFlex,
  Flex,
  BetweenFlex,
  Text,
  StartFlex,
  Img,
  Button,
  ColumnCenterFlex,
  ColumnFlex
} from 'components/El'
import { useSelector, useDispatch } from 'react-redux'
import {
  fetchAgentDivDetail,
  fetchLottStatPeriodsDetail,
  lottStatPeriodsSave,
  updateRenewalStatus
} from 'slices/agent'
import MessageModel from 'components/MessageModel'
import { setShowModal, setVisible } from 'slices/ui'
import { useClickAway } from 'ahooks'
import { formatTime } from 'utils'
import withForm from 'hoc/withForm'
import { Field, Form, ErrorMessage } from 'formik'
import withIconField from 'hoc/withIconField'
import { lottRenewalSchema, lottStatPeriodsSaveSchema } from 'schema/user'
import { CURRENCY_BALANCE, CURRENCY_UNIT, RENEW_STATUS } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'
import Grid from 'components/Grid'
import Icon from 'components/IconFont2'
import { Switch } from 'antd'

const Fields = styled(Field)`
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
const ErrorText = styled.div`
  color: #ff3636;
  position: absolute;
  bottom: -14px;
  left: 0;
  font-size: 12px;
`

const TextField = withIconField(Fields)

const periods = [
  { value: 0, label: '当前周期' },
  { value: -1, label: '上一周期' },
  { value: -2, label: '上上周期' }
]
const IMAGES = {
  USDT: require('assets/currency/USDT.png'),
  TRX: require('assets/currency/TRX.png'),
  CNY: require('assets/currency/CNY.png')
}

const DepositMarginFormUi = ({
  handleSubmit,
  values,
  setFieldValue,
  errors,
  touched,
  isActived,
  isSubmitting,
  ...props
}) => {
  const { t } = useTranslation()
  const rateRefDropdown = useRef(null)
  const currencyRefDropdown = useRef(null)
  const [rateVisible, setRateVisible] = useState(false)
  const [currencyVisible, setCurrencyVisible] = useState(false)
  useClickAway(() => {
    setRateVisible(false)
  }, [rateRefDropdown])
  const { two_factor_auth, is_merchant, account = {} } = useSelector(
    state => state.user
  )
  const enabled_google = two_factor_auth?.enabled_google || false
  const { lott_min_amount, lott_rate_list, rate = {} } = useSelector(
    state => state.agent
  )
  const { lott_odds, real_rate, lott_real_rate, hash_odds } = rate
  return useMemo(() => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <StartFlex flexDirection="column" height="auto" padding="10px">
          <StartFlex color="#575e71" lineHeight="40px">
            {t('选择钱包')}
          </StartFlex>
          <div
            ref={currencyRefDropdown}
            style={{ width: '100%', position: 'relative' }}
          >
            <BetweenFlex
              height="40px"
              borderRadius="8px"
              border="1px solid #e7ebf9"
              bg="#f6f9fe"
              padding="10px"
              onClick={() => {
                setCurrencyVisible(!currencyVisible)
              }}
            >
              <StartFlex width="auto">
                <CurrencyIcon type={values?.currency} />
                <Text
                  color={'#575e71'}
                  fontSize="12px"
                  lineHeight="20px"
                  ml="6px"
                  mr="6px"
                >
                  {CURRENCY_UNIT[values?.currency]}
                </Text>
                <Text color={'#575e71'} fontSize="12px" lineHeight="20px">
                  余额：{account?.[CURRENCY_BALANCE[values?.currency]]}
                </Text>
              </StartFlex>
              <Img
                src={require('assets/agent/sjx.png')}
                width="10px"
                height="auto"
                style={{
                  transform: `rotate(${currencyVisible ? '180deg' : '0deg'})`
                }}
              />
            </BetweenFlex>
            {currencyVisible && (
              <div
                style={{
                  borderRadius: '6px',
                  background: '#f6f9fe',
                  border: '1px solid #e7ebf9',
                  height: 'auto',
                  width: '100%',
                  boxSizing: 'border-box',
                  position: 'absolute',
                  top: '45px',
                  left: '0',
                  zIndex: 1,
                  padding: '0 10px 0',
                  maxHeight: '200px',
                  overflowY: 'auto'
                }}
              >
                {Object.keys(CURRENCY_UNIT).map((s, i) => {
                  const active = Number(s) === Number(values?.currency)
                  return (
                    <BetweenFlex
                      key={i}
                      height="40px"
                      bg={active ? 'active' : 'transparent'}
                      padding="0 10px"
                      borderRadius="8px"
                      onClick={() => {
                        setCurrencyVisible(false)
                        setFieldValue('currency', s)
                      }}
                    >
                      <StartFlex width="auto">
                        <CurrencyIcon type={s} />
                        <Text
                          color={active ? '#fff' : '#575e71'}
                          fontSize="12px"
                          lineHeight="20px"
                          ml="6px"
                          mr="6px"
                        >
                          {CURRENCY_UNIT[s]}
                        </Text>
                        <Text
                          color={active ? '#fff' : '#575e71'}
                          fontSize="12px"
                          lineHeight="20px"
                        >
                          余额：{account?.[CURRENCY_BALANCE[s]]}
                        </Text>
                      </StartFlex>
                    </BetweenFlex>
                  )
                })}
              </div>
            )}
          </div>
          <StartFlex color="#575e71" lineHeight="40px">
            {t('保证金金额')}
          </StartFlex>
          <CenterFlex style={{ position: 'relative' }}>
            <Field
              name="amount"
              component={TextField}
              placeholder={`请输入保证金金额，最低：${lott_min_amount}`}
              type="text"
            />
            <ErrorMessage component={ErrorText} name={'amount'} />
          </CenterFlex>
          {is_merchant && (
            <>
              <StartFlex color="#575e71" lineHeight="40px">
                占成比例
              </StartFlex>
              <div
                ref={rateRefDropdown}
                style={{ width: '100%', position: 'relative' }}
              >
                <BetweenFlex
                  height="40px"
                  borderRadius="8px"
                  border="1px solid #e7ebf9"
                  bg="#f6f9fe"
                  padding="10px"
                  onClick={() => {
                    setRateVisible(!rateVisible)
                  }}
                >
                  <StartFlex width="auto">
                    <Text color="#575e71" fontSize="12px" fontWeight="500">
                      占成比例：{(values.rate * 100)?.toFixed(2)}%
                    </Text>
                  </StartFlex>
                  <Img
                    src={require('assets/agent/sjx.png')}
                    width="10px"
                    height="auto"
                    style={{
                      transform: `rotate(${rateVisible ? '180deg' : '0deg'})`
                    }}
                  />
                </BetweenFlex>
                {rateVisible && (
                  <div
                    style={{
                      borderRadius: '6px',
                      background: '#f6f9fe',
                      border: '1px solid #e7ebf9',
                      height: 'auto',
                      width: '100%',
                      boxSizing: 'border-box',
                      position: 'absolute',
                      top: '45px',
                      left: '0',
                      zIndex: 1,
                      padding: '0 10px 0',
                      maxHeight: '200px',
                      overflowY: 'auto'
                    }}
                  >
                    {lott_rate_list.map((s, i) => {
                      const active = s === values?.rate
                      return (
                        <BetweenFlex
                          key={i}
                          height="40px"
                          bg={active ? 'active' : 'transparent'}
                          padding="0 10px"
                          borderRadius="8px"
                          onClick={() => {
                            setRateVisible(false)
                            setFieldValue('rate', s)
                          }}
                        >
                          <StartFlex width="auto">
                            <Text
                              color={active ? '#fff' : '#575e71'}
                              fontSize="12px"
                            >
                              占成比例：{(s * 100)?.toFixed(2)}%
                            </Text>
                          </StartFlex>
                        </BetweenFlex>
                      )
                    })}
                  </div>
                )}
              </div>
            </>
          )}
          {!is_merchant &&
            real_rate >= 0.02 &&
            lott_real_rate >= 0.02 &&
            lott_odds === 1940 &&
            hash_odds === 1950 && (
              <>
                <StartFlex color="#575e71" lineHeight="40px">
                  占成比例
                </StartFlex>
                <div
                  ref={rateRefDropdown}
                  style={{ width: '100%', position: 'relative' }}
                >
                  <BetweenFlex
                    height="40px"
                    borderRadius="8px"
                    border="1px solid #e7ebf9"
                    bg="#f6f9fe"
                    padding="10px"
                    onClick={() => {
                      setRateVisible(!rateVisible)
                    }}
                  >
                    <StartFlex width="auto">
                      <Text color="#575e71" fontSize="12px" fontWeight="500">
                        占成比例：{(values.rate * 100)?.toFixed(2)}%
                      </Text>
                    </StartFlex>
                    <Img
                      src={require('assets/agent/sjx.png')}
                      width="10px"
                      height="auto"
                      style={{
                        transform: `rotate(${rateVisible ? '180deg' : '0deg'})`
                      }}
                    />
                  </BetweenFlex>
                  {false && (
                    <div
                      style={{
                        borderRadius: '6px',
                        background: '#f6f9fe',
                        border: '1px solid #e7ebf9',
                        height: 'auto',
                        width: '100%',
                        boxSizing: 'border-box',
                        position: 'absolute',
                        top: '45px',
                        left: '0',
                        zIndex: 1,
                        padding: '0 10px 0',
                        maxHeight: '200px',
                        overflowY: 'auto'
                      }}
                    >
                      {lott_rate_list.map((s, i) => {
                        const active = s === values?.rate
                        return (
                          <BetweenFlex
                            key={i}
                            height="40px"
                            bg={active ? 'active' : 'transparent'}
                            padding="0 10px"
                            borderRadius="8px"
                            onClick={() => {
                              setRateVisible(false)
                              setFieldValue('rate', s)
                            }}
                          >
                            <StartFlex width="auto">
                              <Text
                                color={active ? '#fff' : '#575e71'}
                                fontSize="12px"
                              >
                                占成比例：{(s * 100)?.toFixed(2)}%
                              </Text>
                            </StartFlex>
                          </BetweenFlex>
                        )
                      })}
                    </div>
                  )}
                </div>
              </>
            )}
          <StartFlex color="#575e71" lineHeight="40px">
            {t('资金密码')}
          </StartFlex>
          <CenterFlex style={{ position: 'relative' }}>
            <Field
              name="wp_password"
              component={TextField}
              placeholder={'请输入资金密码'}
              type="password"
            />
            <ErrorMessage component={ErrorText} name={'wp_password'} />
          </CenterFlex>
          {enabled_google && (
            <>
              <BetweenFlex height="40px">
                <Text color="#575e71">{t('谷歌验证码')}</Text>
              </BetweenFlex>
              <CenterFlex style={{ position: 'relative' }}>
                <Field
                  name="google_code"
                  component={TextField}
                  placeholder={t('请输入谷歌验证码')}
                  type="text"
                  icon="copy"
                  onPaste={text => setFieldValue('google_code', text)}
                />
                <ErrorMessage component={ErrorText} name={'google_code'} />
              </CenterFlex>
            </>
          )}
          <StartFlex height="40px">
            <Text color="active" fontSize="12px">
              温馨提示：
            </Text>
            <Text color="#575e71" fontSize="12px">
              存入资金后，需要等周期结算，过程中无法终止。
            </Text>
          </StartFlex>
          <CenterFlex
            bg={!isActived || isSubmitting ? '#ccc' : 'active'}
            height="40px"
            borderRadius="10px"
            mt="15px"
            disabled={!isActived || isSubmitting}
          >
            <Button
              color="white"
              width="100%"
              height="100%"
              fontSize="14px"
              fontWeight="bold"
              type="submit"
            >
              {isSubmitting ? t('提交中...') : t('确定')}
            </Button>
          </CenterFlex>
        </StartFlex>
      </Form>
    )
  }, [
    handleSubmit,
    t,
    values.currency,
    values.rate,
    account,
    currencyVisible,
    lott_min_amount,
    is_merchant,
    rateVisible,
    lott_rate_list,
    real_rate,
    lott_real_rate,
    lott_odds,
    hash_odds,
    enabled_google,
    isActived,
    isSubmitting,
    setFieldValue
  ])
}
const DepositMarginModalContent = ({ hideClick, extra }) => {
  const { refresh } = extra
  const { is_merchant, two_factor_auth } = useSelector(state => state.user)
  const enabled_google = two_factor_auth?.enabled_google || false
  const { currency } = useSelector(state => state.wallet)
  const {
    lott_min_amount,
    lott_max_amount,
    lott_stat_periods_detail
  } = useSelector(state => state.agent)
  const Component = useMemo(
    () =>
      withForm({
        initialValues: {
          amount: '',
          currency,
          wp_password: '',
          rate: is_merchant ? 0.2 : 0.1,
          renewal_status:
            lott_stat_periods_detail?.renewal_status === null
              ? 0
              : lott_stat_periods_detail.renewal_status
        },
        validationSchema: lottStatPeriodsSaveSchema({
          enabled_google,
          min: lott_min_amount,
          max: lott_max_amount
        }),
        action: lottStatPeriodsSave,
        onSuccess: () => {
          Toast.success('存入保证金成功', 2)
          refresh()
          hideClick()
        },
        onError: ({ error }) => {
          error && Toast.fail(error.message, 2)
        }
      })(DepositMarginFormUi),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      is_merchant,
      enabled_google,
      lott_min_amount,
      lott_max_amount,
      refresh,
      hideClick
    ]
  )
  return useMemo(() => <Component />, [])
}
const DepositMarginModal = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const show = visible && type === 'DepositMarginModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t(`存入保证金`)}
      buttonShow={false}
      extra={extra}
      Contents={DepositMarginModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        height: 'auto',
        width: '90%'
      }}
    />
  ) : null
}
const RenewFormUi = ({
  handleSubmit,
  values,
  setFieldValue,
  errors,
  touched,
  isActived,
  isSubmitting,
  ...props
}) => {
  const { t } = useTranslation()
  const rateRefDropdown = useRef(null)
  const [rateVisible, setRateVisible] = useState(false)
  useClickAway(() => {
    setRateVisible(false)
  }, [rateRefDropdown])
  const { two_factor_auth, is_merchant } = useSelector(state => state.user)
  const enabled_google = two_factor_auth?.enabled_google || false
  const { lott_rate_list, lott_stat_periods_detail } = useSelector(
    state => state.agent
  )

  // 续存状态
  // 0/null: 未设置续存 , 1: 全额, 2: 本金 3: 自定义
  const [renew, setRenew] = useState(lott_stat_periods_detail.renewal_status)

  const handleSwitchChange = useCallback(
    value => {
      setRenew(value)
      setFieldValue('renewal_status', value)
    },
    [setFieldValue]
  )

  return useMemo(() => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <StartFlex flexDirection="column" height="auto" padding="10px">
          <Field>
            {filed => {
              return (
                <ColumnFlex height="auto" style={{ position: 'relative' }}>
                  <BetweenFlex height="auto">
                    <StartFlex color="#575e71" lineHeight="40px">
                      {t('本金续存')}
                    </StartFlex>

                    <Switch
                      checked={renew === 2}
                      onChange={() => handleSwitchChange(renew === 2 ? 0 : 2)}
                    />
                  </BetweenFlex>
                  <BetweenFlex height="auto">
                    <StartFlex color="#575e71" lineHeight="40px">
                      {t('全额续存')}
                    </StartFlex>
                    <Switch
                      checked={renew === 1}
                      onChange={() => handleSwitchChange(renew === 1 ? 0 : 1)}
                    />
                  </BetweenFlex>
                  <BetweenFlex height="auto">
                    <StartFlex color="#575e71" lineHeight="40px">
                      {t('自定义续存')}
                    </StartFlex>
                    <Switch
                      checked={renew === 3}
                      onChange={() => handleSwitchChange(renew === 3 ? 0 : 3)}
                    />
                  </BetweenFlex>

                  <ErrorMessage component={ErrorText} name={'renewal_status'} />
                </ColumnFlex>
              )
            }}
          </Field>
          {renew === 3 && (
            <>
              <StartFlex color="#575e71" lineHeight="40px">
                {t('领取金额百分比存入')}
              </StartFlex>
              <CenterFlex style={{ position: 'relative' }}>
                <Field
                  name="renewal_rate"
                  component={TextField}
                  placeholder={'请输入比例: 10~100'}
                  type="number"
                />
                <ErrorMessage component={ErrorText} name={'renewal_rate'} />
              </CenterFlex>

              {is_merchant && (
                <>
                  <StartFlex color="#575e71" lineHeight="40px">
                    占成比例
                  </StartFlex>
                  <div
                    ref={rateRefDropdown}
                    style={{ width: '100%', position: 'relative' }}
                  >
                    <BetweenFlex
                      height="40px"
                      borderRadius="8px"
                      border="1px solid #e7ebf9"
                      bg="#f6f9fe"
                      padding="10px"
                      onClick={() => {
                        setRateVisible(!rateVisible)
                      }}
                    >
                      <StartFlex width="auto">
                        <Text color="#575e71" fontSize="12px" fontWeight="500">
                          占成比例：{(values.rate * 100)?.toFixed(2)}%
                        </Text>
                      </StartFlex>
                      <Img
                        src={require('assets/agent/sjx.png')}
                        width="10px"
                        height="auto"
                        style={{
                          transform: `rotate(${
                            rateVisible ? '180deg' : '0deg'
                          })`
                        }}
                      />
                    </BetweenFlex>
                    {rateVisible && (
                      <div
                        style={{
                          borderRadius: '6px',
                          background: '#f6f9fe',
                          border: '1px solid #e7ebf9',
                          height: 'auto',
                          width: '100%',
                          boxSizing: 'border-box',
                          position: 'absolute',
                          top: '45px',
                          left: '0',
                          zIndex: 1,
                          padding: '0 10px 0',
                          maxHeight: '200px',
                          overflowY: 'auto'
                        }}
                      >
                        {lott_rate_list.map((s, i) => {
                          const active = s === values?.rate
                          return (
                            <BetweenFlex
                              key={i}
                              height="40px"
                              bg={active ? 'active' : 'transparent'}
                              padding="0 10px"
                              borderRadius="8px"
                              onClick={() => {
                                setRateVisible(false)
                                setFieldValue('rate', s)
                              }}
                            >
                              <StartFlex width="auto">
                                <Text
                                  color={active ? '#fff' : '#575e71'}
                                  fontSize="12px"
                                >
                                  占成比例：{(s * 100)?.toFixed(2)}%
                                </Text>
                              </StartFlex>
                            </BetweenFlex>
                          )
                        })}
                      </div>
                    )}
                  </div>
                </>
              )}
            </>
          )}
          <StartFlex color="#575e71" lineHeight="40px">
            {t('资金密码')}
          </StartFlex>
          <CenterFlex style={{ position: 'relative' }}>
            <Field
              name="wp_password"
              component={TextField}
              placeholder={'请输入资金密码'}
              type="password"
            />
            <ErrorMessage component={ErrorText} name={'wp_password'} />
          </CenterFlex>

          {enabled_google && (
            <>
              <BetweenFlex height="40px">
                <Text color="#575e71">{t('谷歌验证码')}</Text>
              </BetweenFlex>
              <CenterFlex style={{ position: 'relative' }}>
                <Field
                  name="google_code"
                  component={TextField}
                  placeholder={t('请输入谷歌验证码')}
                  type="text"
                  icon="copy"
                  onPaste={text => setFieldValue('google_code', text)}
                />
                <ErrorMessage component={ErrorText} name={'google_code'} />
              </CenterFlex>
            </>
          )}
          <BetweenFlex height="auto" mt="15px">
            <StartFlex color="#575e71" width="auto">
              当前续存状态
            </StartFlex>
            <Text color="#4080FF">
              {RENEW_STATUS[lott_stat_periods_detail.renewal_status]}
              {lott_stat_periods_detail.renewal_status === 0 &&
                ',请设置续存状态'}
            </Text>
          </BetweenFlex>
          <StartFlex
            height="40px"
            marginTop="20px"
            flexDirection="column"
            marginBottom="10px"
            style={{ display: 'flex', alignItems: ' self-start' }}
          >
            <Text
              color="active"
              fontSize="12px"
              style={{ whiteSpace: 'nowrap' }}
            >
              温馨提示：
            </Text>
            <Text
              color="#575e71"
              fontSize="12px"
              style={{ whiteSpace: 'nowrap' }}
            >
              1.保证金存入无法退回！
            </Text>
            <Text color="#575e71" fontSize="12px">
              2.保证金存入CNY及TRX将会按比例自动兑换成USDT，分红将会以USDT进行发放
            </Text>
          </StartFlex>

          <CenterFlex
            bg={!isActived || isSubmitting ? '#ccc' : 'active'}
            height="40px"
            borderRadius="10px"
            mt="15px"
            disabled={!isActived || isSubmitting}
          >
            <Button
              color="white"
              width="100%"
              height="100%"
              fontSize="14px"
              fontWeight="bold"
              type="submit"
            >
              {isSubmitting ? t('提交中...') : t('确定')}
            </Button>
          </CenterFlex>
        </StartFlex>
      </Form>
    )
  }, [
    enabled_google,
    handleSubmit,
    handleSwitchChange,
    isActived,
    isSubmitting,
    is_merchant,
    lott_rate_list,
    lott_stat_periods_detail.renewal_status,
    rateVisible,
    renew,
    setFieldValue,
    t,
    values.rate
  ])
}

const RenewModalContent = ({ hideClick, extra }) => {
  const { refresh } = extra
  const { two_factor_auth } = useSelector(state => state.user)
  const enabled_google = two_factor_auth?.enabled_google || false
  const Component = useMemo(
    () =>
      withForm({
        initialValues: {
          rate: 0.2,
          renewal_status: 0,
          wp_password: ''
        },
        validationSchema: lottRenewalSchema({
          enabled_google,
          renewal_status: 0
        }),
        enableFormCache: true,
        action: updateRenewalStatus,
        onSuccess: () => {
          Toast.success('设置续存成功', 2)
          hideClick()

          refresh()
        },
        onError: ({ error }) => {
          error && Toast.fail(error.message, 2)
        }
      })(RenewFormUi),
    [enabled_google, refresh, hideClick]
  )
  return useMemo(() => <Component />, [])
}
const RenewModal = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const show = visible && type === 'RenewModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={
        <CenterFlex
          style={{
            gap: '5px'
          }}
        >
          {t(`续存`)}
          <Icon
            className="icon-sb"
            color="#4080FF"
            style={{ fontSize: '18px' }}
            onClick={() => {
              dispatch(
                setShowModal({
                  type: 'RenewalInstructions'
                })
              )
            }}
          />
        </CenterFlex>
      }
      buttonShow={false}
      extra={extra}
      Contents={RenewModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        height: 'auto',
        width: '90%'
      }}
    />
  ) : null
}
const RenewalInstructionsModalContent = ({ hideClick, extra }) => {
  const { t } = useTranslation()

  return (
    <ColumnFlex padding="10px">
      <Text fontSize="12px" color="#575e71" lineHeight="20px">
        1.开启本金续存后，周期结束时，存入的保证金将
        按本周期所选占成比例自动转存至下个周期。
      </Text>
      <Text fontSize="12px" color="#575e71" lineHeight="20px">
        2.开启全额续存后，周期结束时，存入的保证金及
        获得的分红将按本周期所选占成比例自动转存至下 个周期。
      </Text>
      <Text fontSize="12px" color="#575e71" lineHeight="20px">
        3.自定义续存，周期结束时，下周期将按设置的保证金额及占成比例自动转存至下个周期。
      </Text>

      <CenterFlex
        bg="active"
        height="40px"
        borderRadius="10px"
        mt="15px"
        onClick={hideClick}
      >
        <Button
          color="white"
          width="auto"
          height="100%"
          fontSize="14px"
          fontWeight="bold"
        >
          {t('确定')}
        </Button>
      </CenterFlex>
    </ColumnFlex>
  )
}
const RenewalInstructionsModal = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const show = visible && type === 'RenewalInstructions'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t(`续存说明`)}
      buttonShow={false}
      extra={extra}
      Contents={RenewalInstructionsModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        height: 'auto',
        width: '90%'
      }}
    />
  ) : null
}

// 周期按钮组
const BtnGroup = ({ cur, setFilterValue }) => {
  const ButtonGroup = styled.div`
    display: flex;
    border: 1px solid #e5eaf3;
    border-radius: 8px;
    overflow: hidden;
    background-color: #fff;
  `

  const Button = styled.button`
    padding: 8px 16px;
    text-align: center;
    border: none;
    background: transparent;
    color: ${({ isActive }) => (isActive ? '#5180f6' : '#aab7cf')};
    font-size: 14px;
    cursor: pointer;
    transition: all 0.3s ease;

    &:not(:first-child) {
      border-left: 1px solid #e5eaf3;
    }
  `

  return (
    <ButtonGroup>
      {periods.map((s, index) => {
        const active = cur.value === s.value

        return (
          <Button
            key={index}
            isActive={active}
            onClick={() => {
              setFilterValue('periods_num', s.value)
            }}
          >
            {s.label}
          </Button>
        )
      })}
    </ButtonGroup>
  )
}

// 基础信息
const Commission = () => {
  const { t } = useTranslation()
  const { lott_stat_periods_detail } = useSelector(state => state.agent)

  return (
    <>
      <BetweenFlex
        height="auto"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {t('基础信息')}
        </Text>
      </BetweenFlex>
      <Grid
        width="100%"
        style={{
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(2, 1fr)',
          borderRadius: '8px',
          height: 'auto',
          gap: '1px'
        }}
      >
        <ColumnCenterFlex height="100px" bg="#f6f9fe" borderRadius="8px 0 0 0 ">
          <Text color="#6476a0">{t('续存情况')}</Text>
          <Text color="active">
            {RENEW_STATUS[lott_stat_periods_detail.renewal_status]}
          </Text>
        </ColumnCenterFlex>

        <ColumnCenterFlex height="100px" bg="#f6f9fe" borderRadius="0 8px 0 0 ">
          <Text color="#6476a0">{t('我的占成')}</Text>
          <Text color="#6476a0" fontWeight="bold">
            {(lott_stat_periods_detail?.rate * 100)?.toFixed(2)}%
          </Text>
        </ColumnCenterFlex>
        <ColumnCenterFlex
          height="100px"
          bg="#f6f9fe"
          borderRadius="0 8px 8px 0 "
        >
          <Text color="#6476a0">{t('团队当期亏损')}</Text>
          <Text color="#6476a0" fontWeight="bold">
            {lott_stat_periods_detail?.team_lott_np}
            <Img ml="10px" src={IMAGES.USDT} height="14px" width="auto" />
          </Text>
        </ColumnCenterFlex>
        <ColumnCenterFlex height="100px" bg="#f6f9fe" borderRadius="0 0 0 8px ">
          <Text color="#6476a0">{t('占成结算')}</Text>
          <Text color="#6476a0" fontWeight="bold">
            {lott_stat_periods_detail?.lott_div_real}
            <Img ml="10px" src={IMAGES.USDT} height="14px" width="auto" />
          </Text>
        </ColumnCenterFlex>
        <ColumnCenterFlex height="100px" bg="#f6f9fe" borderRadius="0 0 8px 0 ">
          <Text color="#6476a0">{t('退回保证金')}</Text>
          <Text color="#6476a0" fontWeight="bold">
            {lott_stat_periods_detail?.lott_div_real > 0
              ? lott_stat_periods_detail?.amount
              : lott_stat_periods_detail?.lott_fee}
            <Img ml="10px" src={IMAGES.USDT} height="14px" width="auto" />
          </Text>
        </ColumnCenterFlex>
      </Grid>
    </>
  )
}
const DividendInstructions = () => {
  const { t } = useTranslation()
  return (
    <div>
      <BetweenFlex
        height="auto"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {t('温馨提示')}
        </Text>
      </BetweenFlex>
      <Flex
        bg="#f6f9fe"
        borderRadius="8px"
        height="auto"
        padding="10px"
        flexDirection="column"
      >
        <Text fontSize="12px" color="#6476a0" lineHeight="20px">
          1.招商代理可选彩票占成 20% /30%/40%/50%|
          自由占成，获得占成分红金额上限会不超过保证金金额，半个月为一个周期算；
          例：9/1 凌晨 03:00开始～ 9/16 凌晨03:00
          结束，为一个周期。保证金存入时间（必须在下周期开始之前完成存入）【每月1号和16号凌晨03;00之前存入】
        </Text>
        <Text fontSize="12px" color="#6476a0" lineHeight="20px">
          2.保证金存入后无法提出，直至周期占成结算完成后自动解除井退回钱包，占成为整线团队盈亏计算，如团队下级代理有参与占成则不会重复计算盈亏数据。
        </Text>
        <Text fontSize="12px" color="#6476a0" lineHeight="20px">
          3.招商以下层级同时满足哈希1950赔率，彩票1940赔率，满契约的也可以参与占成
          ，规则与上面招商占成规则相同
        </Text>
      </Flex>
    </div>
  )
}
export default () => {
  const { now_lott_stat_periods_detail } = useSelector(state => state.agent)
  const { t } = useTranslation()

  const initialFilters = {
    periods_num: periods[0]?.value
  }

  const [filters, setFilters] = useState(initialFilters)
  const dispatch = useDispatch()
  const setFilterValue = (field, value) => {
    if (value === null) {
      delete filters[field]
      setFilters({ ...filters })
    } else {
      setFilters({ ...filters, [field]: value })
    }
  }
  const f = useCallback(() => {
    dispatch(fetchLottStatPeriodsDetail({ filters })).catch(error => {
      error && Toast.fail(error?.message, 1.5)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, filters])
  useEffect(() => {
    f()
  }, [f])
  const cur = periods?.find(s => s.value === filters.periods_num)
  useEffect(() => {
    dispatch(fetchAgentDivDetail()).catch(error => {
      error && Toast.fail(error?.message, 1.5)
    })
  }, [dispatch])
  return (
    <CenterFlex flexDirection="column" padding="10px">
      <BetweenFlex
        mt="15px"
        bg="#f6f9fe"
        height="auto"
        borderRadius="8px"
        padding="10px 15px"
      >
        <ColumnCenterFlex height="auto" width="auto">
          <StartFlex
            flexDirection="column"
            alignItems="flex-start"
            width="auto"
          >
            <StartFlex>
              <Text color="#909fbb" fontSize="20px">
                {t('本周期已存保证金')}
              </Text>
              <Text ml="15px" fontSize="30px" color="#575e71">
                {now_lott_stat_periods_detail?.amount}
              </Text>
              <Img ml="10px" src={IMAGES.USDT} height="25px" width="auto" />
            </StartFlex>

            <StartFlex margin="5px 0">
              <Text color="#6476a0" fontSize="12px">
                {t('本期时间')}：
                {`${formatTime(
                  now_lott_stat_periods_detail?.start,
                  'YYYY/MM/DD 03:00:01'
                )}至${formatTime(
                  now_lott_stat_periods_detail?.end,
                  'YYYY/MM/DD 03:00:00'
                )}`}
              </Text>
            </StartFlex>
            <StartFlex
              flexDirection="column"
              alignItems="flex-start"
              width="auto"
            >
              <StartFlex>
                <Text color="#909fbb" fontSize="20px">
                  {t('下周期已存保证金')}
                </Text>
                <Text ml="15px" fontSize="30px" color="#575e71">
                  {now_lott_stat_periods_detail?.next_period_amount}
                </Text>
                <Img ml="10px" src={IMAGES.USDT} height="25px" width="auto" />
              </StartFlex>

              <StartFlex margin="5px 0">
                <Text color="#6476a0" fontSize="12px">
                  {t('本期时间')}：
                  {`${formatTime(
                    now_lott_stat_periods_detail?.next_start,
                    'YYYY/MM/DD 03:00:01'
                  )}至${formatTime(
                    now_lott_stat_periods_detail?.next_end,
                    'YYYY/MM/DD 03:00:00'
                  )}`}
                </Text>
              </StartFlex>
            </StartFlex>
          </StartFlex>
        </ColumnCenterFlex>
        <ColumnFlex
          width="auto"
          height="auto"
          style={{
            gap: '10px'
          }}
        >
          <Button
            style={{
              minWidth: '250px'
            }}
            width="auto"
            bg="#4080ff"
            padding="0 25px"
            onClick={() => {
              dispatch(
                setShowModal({
                  type: 'DepositMarginModal',
                  extra: { refresh: f }
                })
              )
            }}
          >
            <Text color="#fff">存入保证金</Text>
          </Button>
          <Button
            width="auto"
            bg="#E7EBF9"
            padding="0 25px"
            style={{
              minWidth: '250px'
            }}
            onClick={() => {
              dispatch(
                setShowModal({
                  type: 'RenewModal',
                  extra: { refresh: f }
                })
              )
            }}
          >
            <Text color="#6476A0">续存</Text>
          </Button>
        </ColumnFlex>
      </BetweenFlex>
      <StartFlex mt="15px" height="auto">
        <BtnGroup cur={cur} setFilterValue={setFilterValue} />
        {/* <Text color="#6476a0" fontSize="12px">
          {`${formatTime(
            lott_stat_periods_detail?.start,
            'YYYY/MM/DD'
          )}-${formatTime(lott_stat_periods_detail?.end, 'YYYY/MM/DD')}`}
        </Text> */}
      </StartFlex>
      <Commission />
      <DividendInstructions />
      <DepositMarginModal />
      <RenewalInstructionsModal />

      <RenewModal />
    </CenterFlex>
  )
}
