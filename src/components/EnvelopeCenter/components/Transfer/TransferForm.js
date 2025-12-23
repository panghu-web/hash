import React, { useMemo, useState, useEffect, useCallback } from 'react'
import {
  Flex,
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Button,
  Text
} from 'components/El'
import styled from 'styled-components'
import { Field, Form, ErrorMessage } from 'formik'
import { FadingCircle } from 'styled-spinkit'
import { useDispatch, useSelector } from 'react-redux'
import { navigate, useLocation } from '@reach/router'

import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import withField from 'hoc/withField'
import { ListLoading } from 'components/Loading'
import withForm from 'hoc/withForm'
import { withTransferSchema } from 'schema/cashier'
import { fetchTransferConf, transferToUser } from 'slices/user'
import { CURRENCY_BALANCE, CURRENCY_MAX_TRANSFER, CURRENCY_UNIT } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'
import { SplitInputField } from 'components/FormField'
import { defaultTabList } from 'hoc/withTabs'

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
const TextField = withField(Fields)

const CurrencyItem = styled(CenterFlex)`
  position: relative;
  overflow: hidden;
  &.active {
    &:before {
      content: '';
      position: absolute;
      right: 0;
      bottom: 0;
      width: 0;
      height: 0;
      border-bottom: 20px solid #ce1c0d;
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
      z-index: 2;
    }
  }
`
const FormUi = ({
  values,
  handleSubmit,
  setFieldValue,
  setFieldError,
  validateForm,
  errors,
  touched,
  onShare,
  setCurrency,
  renderTabs,
  isSubmitting
}) => {
  const { t } = useTranslation()
  const { transfer_conf, account } = useSelector(state => state.user)
  const balance = account[CURRENCY_BALANCE[values?.currency]] || '0.00'

  const isBalance =
    account?.[CURRENCY_BALANCE?.[values?.currency]] >= values.amount
  const active = useMemo(() => {
    return Object.values(values).every(
      val => val !== undefined && val !== null && val !== ''
    )
  }, [values])

  useEffect(() => {
    if (!isBalance) {
      Toast.fail('余额不足', 2)
    }
  }, [isBalance, setFieldError])
  return (
    <Form onSubmit={handleSubmit}>
      <StartFlex
        bg="#fff"
        style={{
          boxShadow: '0 0 10px 1px #eaf0ff'
        }}
        borderRadius="8px"
        padding="0 16px 10px 16px"
        flexDirection="column"
      >
        <BetweenFlex mb="10px" mt="15px">
          <Flex width="auto" color="#333" fontSize="14px">
            {t('转账币种')}
          </Flex>
        </BetweenFlex>

        <BetweenFlex
          style={{
            gap: '10px'
          }}
        >
          {Object.keys(CURRENCY_UNIT).map((s, i) => {
            const active = Number(values.currency) === Number(s)
            return (
              <CurrencyItem
                key={i}
                width="100%"
                height="40px"
                borderRadius="8px"
                className={active ? 'active' : ''}
                style={{
                  border: `1px solid ${active ? '#CE1C0D' : '#e7ebf9'}`,
                  background: active ? '#FFF5F4' : '#e7ebf9'
                }}
                onClick={() => {
                  setFieldValue && setFieldValue('currency', s)
                  setCurrency(s)
                }}
              >
                <CurrencyIcon type={s} width="16px" />
                <Text
                  color={active ? 'active' : '#575e71'}
                  fontSize="14px"
                  ml="4px"
                >
                  {CURRENCY_UNIT[s]}
                </Text>
              </CurrencyItem>
            )
          })}
        </BetweenFlex>
        <Flex mt="15px" color="#333" fontSize="14px" mb="10px">
          {t('账号')}
        </Flex>
        <CenterFlex style={{ position: 'relative' }}>
          <Field
            name="to_username"
            component={TextField}
            placeholder={'请输入对方账号'}
            type="text"
          />
          <ErrorMessage component={ErrorText} name={'to_username'} />
        </CenterFlex>
        <BetweenFlex color="#333" fontSize="14px" mb="10px" mt="15px">
          <Text> {t('转账金额')}</Text>
          <Text>
            {t('余额')}:<Text color="#CE1C0D">{balance}</Text>
          </Text>
        </BetweenFlex>
        <CenterFlex style={{ position: 'relative' }}>
          <Field
            name="amount"
            component={TextField}
            placeholder={`单笔转账限额${
              transfer_conf?.[CURRENCY_MAX_TRANSFER?.[values?.currency]]
            }`}
            type="number"
          />
          <ErrorMessage component={ErrorText} name={'amount'} />
        </CenterFlex>

        <Flex color="#333" fontSize="14px" mb="10px" mt="15px">
          {t('设置流水倍数')}
        </Flex>
        <CenterFlex style={{ position: 'relative' }}>
          <Field
            name="flow"
            component={TextField}
            placeholder={`${transfer_conf?.min_flow}-${transfer_conf?.max_flow}`}
            type="number"
          />
          <ErrorMessage component={ErrorText} name={'flow'} />
        </CenterFlex>
        <BetweenFlex mt="10px">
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
        <BetweenFlex height="60px">
          <Button
            mx="5px"
            color="white"
            fontSize="14px"
            fontWeight="bold"
            type="button"
            onClick={() => {
              navigate('/user/fund_details?tabIndex=Transfer')
            }}
          >
            <CenterFlex bg={'#e1f1ff'} height="40px" borderRadius="8px">
              <Text fontSize="14px" color="active" ml="5px">
                {t('转账记录')}
              </Text>
            </CenterFlex>
          </Button>
          <Button
            mx="5px"
            color="white"
            fontSize="14px"
            fontWeight="bold"
            type="submit"
            disabled={!active}
            bg={!active ? '#c5cee0' : 'active'}
            onClick={e => {
              if (!isBalance) {
                Toast.fail('余额不足', 2)
                e.stopPropagation()
                e.preventDefault()
              }
            }}
          >
            <CenterFlex height="40px" borderRadius="8px">
              {isSubmitting ? (
                <CenterFlex height="auto">
                  <CenterFlex width="18px" height="18px">
                    <FadingCircle size={16} color={'white'} />
                  </CenterFlex>
                  <Text fontSize="14px" color="white" ml="5px">
                    {t('转账中')}...
                  </Text>
                </CenterFlex>
              ) : (
                <Text fontSize="14px" color="white" ml="5px">
                  {t('确定')}
                </Text>
              )}
            </CenterFlex>
          </Button>
        </BetweenFlex>
      </StartFlex>
    </Form>
  )
}

const TransferForm = () => {
  const { transfer_conf } = useSelector(state => state.user)
  const [initialCurrency, setCurrency] = useState(
    useSelector(state => state.wallet.initialCurrency)
  )
  const location = useLocation()

  const { user_id } = location.state || {}

  const Com = withForm({
    initialValues: {
      amount: '',
      currency: Number(initialCurrency), // 币种
      wp_password: '',
      to_username: user_id || '',
      flow: ''
    },
    isControlTab: true,
    action: transferToUser,
    tabList: defaultTabList,
    validationSchema: () =>
      withTransferSchema({
        min_amount: 0,
        max_amount: transfer_conf?.[CURRENCY_MAX_TRANSFER?.[initialCurrency]],
        min_flow: transfer_conf?.min_flow,
        max_flow: transfer_conf?.max_flow
      }),
    onSuccess: ({ values, data }) => {
      Toast.success('转账成功', 2)
      navigate(`/user/envelope?tabIndex=Transfer&step=done`, {
        state: { item: { ...values, created: Date.now() } }
      })
    },
    onError: ({ error, props }) => {
      error && Toast.fail(error.message, 2)
    }
  })(FormUi)
  return useMemo(() => {
    return <Com setCurrency={setCurrency} />
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

export default () => {
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(false)
  const fetchConfs = useCallback(() => {
    if (loading) return
    setLoading(true)
    dispatch(fetchTransferConf())
      .catch(error => {
        Toast.fail(error?.message, 3)
        console.log(error)
      })
      .finally(() => {
        setLoading(false)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])
  useEffect(() => {
    fetchConfs()
  }, [fetchConfs])
  return loading ? <ListLoading /> : <TransferForm />
}
