import React, { useMemo, useState, useEffect } from 'react'
import styled from 'styled-components'
import {
  Flex,
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Button,
  Img,
  Text,
  ColumnFlex
} from 'components/El'
import Icon from 'components/IconFont'
import Icon2 from 'components/IconFont2'
import {
  CURRENCY_BALANCE,
  CURRENCY_C_FLOW_BALANCE,
  CURRENCY_UNIT,
  CURRENCY_MIN_WITHDRAW,
  CURRENCY_MAX_WITHDRAW
} from 'enum'
import useService from 'hooks/useService'
import { Field, Form, ErrorMessage } from 'formik'
import { FadingCircle } from 'styled-spinkit'
import { useSelector, useDispatch } from 'react-redux'
import { navigate } from '@reach/router'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { AmountField, ErrorText } from './App'
import { TypeTab } from 'components/User/Withdraw/App'
import withData from 'hoc/withData'
import useCheckBinding from 'hooks/useCheckBinding'
import { withdrawFaitSchema } from 'schema/cashier'
import {
  fetchWithdrawalsLimit,
  setResultData,
  setWithdrawalStatus
} from 'slices/withdrawal'
import withHashWithdrawal from 'hoc/withHashWithdrawal'
import CurrencyIcon from 'components/CurrencyIcon'
import BankIcon from 'components/BankIcon'
import Select from 'components/Select'
import CurrencyRadio from '../../../components/Custom/CurrencyRadio'
import { fetchBopayBuyUrl, fetchKkpayBuyUrl } from 'slices/recharge'
import { TipsConfirm } from 'components/TipsConfirm'
import useSecurityLockTips from 'hooks/useSecurityLockTips'
import { setShowModal } from 'slices/ui'
import { useFlowDataCondition } from 'hooks/useFlowDataCondition'
import useWithdrawalStatus from 'hooks/useWithdrawalStatus'
import { SplitInputField } from 'components/FormField'

const Ellipsis = styled(Text)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`

const BankCardItem = ({ item }) => {
  return (
    <StartFlex height="auto">
      <BankIcon name={item.open_bank} width="20px" height="20px" />
      <Text color="#5e5f6f" fontSize="14px" ml="3px">
        {item.label} ({item.account})
      </Text>
    </StartFlex>
  )
}

const AlipayCardItem = ({ item }) => {
  return (
    <StartFlex height="auto">
      <CurrencyIcon type={item.name} width="14px" mr="2px" />
      <Text color="#5e5f6f" fontSize="14px" ml="3px">
        {item.label} ({item.account})
      </Text>
    </StartFlex>
  )
}

const WithdrawalForm = props => {
  const {
    min,
    cardFilters,
    defaultCard,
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
  // const { cards = [] } = useSelector(state => state.cards)
  const { handleOpenBindingAddress } = useCheckBinding()
  const [currentCard, setCurrentCard] = useState(defaultCard)
  // const refDropdown = useRef(null)
  // useClickAway(() => {
  //   setVisible(false)
  // }, [refDropdown])
  const balance = account[CURRENCY_BALANCE[currency]] || 0
  const commissionBalance = account_c?.[CURRENCY_C_FLOW_BALANCE[currency]] || 0
  const currentBalance = w_type === 'balance' ? balance : commissionBalance
  const unit = CURRENCY_UNIT[currency]
  const isLimit = () => {
    if (values.amount < min) {
      Toast.fail(`最低提现额度为${min}${unit}`, 2)
      return false
    }
    return true
  }
  const current = useMemo(() => {
    return currentCard?.alias + '提现'
  }, [currentCard.alias])

  const { isPassed } = useSecurityLockTips({ current })
  const { handleOpenServiceModel } = useService()
  const { isFlowDataCondition, flowData } = useFlowDataCondition()
  const { getHandleFee, feesData } = useWithdrawalStatus()

  const selectOptions = useMemo(() => {
    let list = []
    if (currentCard?.name === 'alipay') {
      list = currentCard?.items?.map(i => {
        return {
          ...i,
          label: i.alias,
          value: i.account
        }
      })
    }
    if (currentCard?.name === 'bank') {
      list = currentCard?.items?.map(i => {
        return {
          ...i,
          label: i.open_bank,
          value: i.open_bank
        }
      })
    }
    return list || []
  }, [currentCard])

  useEffect(() => {
    if (!values.amount) return
    getHandleFee({ w_type, amount: values.amount })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [w_type, values.amount])

  return (
    <Form onSubmit={handleSubmit} style={{ maxWidth: '460px' }}>
      <StartFlex
        borderRadius="8px"
        flexDirection="column"
        alignItems="flex-start"
        style={{
          gap: 10,
          padding: 0,
          transition: 'all 0.2s ease-in-out'
        }}
      >
        {!isPassed && (
          <ColumnFlex>
            <TipsConfirm current={current} />
          </ColumnFlex>
        )}
        <StartFlex color="#333" fontSize="12px" mt="10px">
          {t('提现类型')}
        </StartFlex>
        <TypeTab {...props} />
        <CurrencyRadio
          options={cardFilters}
          label="提现至"
          span={3}
          isLabelButton={['bopay', 'kkpay'].includes(currentCard?.name)}
          selected={currentCard}
          onSelected={s => {
            setFieldValue('channel_name', s.name || '')
            if (s.name === 'alipay') {
              setFieldValue('gateway_name', 'kkpay')
            } else if (s.name === 'bank') {
              setFieldValue('gateway_name', 'kkpay')
              setFieldValue('open_bank', s.open_bank || '')
            } else {
              setFieldValue('gateway_name', s.name || '')
            }
            setFieldValue('card_id', s.id || '')
            setFieldValue('account', s.account || '')
            setCurrentCard(s)
          }}
          onPage={() => {
            navigate(
              `/help/fiat_tutorial?channelName=${currentCard?.name}&type=sell`
            )
          }}
        />
        {isPassed && (
          <>
            {currentCard && (
              <StartFlex color="#333" fontSize="12px" mt="10px">
                {t('您的')}
                {currentCard?.alias}
                {['alipay', 'bank'].includes(currentCard?.name)
                  ? t('账户')
                  : t('钱包地址')}
              </StartFlex>
            )}
            <StartFlex height="auto" mt="6px">
              {currentCard?.confirmed ? (
                <BetweenFlex height="auto">
                  {['alipay', 'bank'].includes(currentCard?.name) ? (
                    <Select
                      valueMode="object"
                      options={selectOptions}
                      value={
                        currentCard?.name === 'bank'
                          ? values.open_bank
                          : values.account
                      }
                      placeholder={`请选择${currentCard?.alias}账户`}
                      style={{ width: '500px' }}
                      renderItem={item =>
                        currentCard?.name === 'bank' ? (
                          <BankCardItem item={item} />
                        ) : (
                          <AlipayCardItem item={item} />
                        )
                      }
                      suffixIcon={() => (
                        <Icon2
                          className="icon-xl"
                          color="#aab7cf"
                          style={{ fontSize: 6, marginTop: 3 }}
                        />
                      )}
                      onChange={s => {
                        if (s.name === 'bank') {
                          setFieldValue('open_bank', s.label)
                          setFieldValue('gateway_name', 'kkpay')
                        }
                        if (s.name === 'alipay') {
                          setFieldValue('gateway_name', 'kkpay')
                        }
                        setFieldValue('card_id', s.id || '')
                        setFieldValue('channel_name', s.name || '')
                        setFieldValue('account', s.account || '')
                        setCurrentCard({
                          ...s,
                          items: selectOptions,
                          confirmed: true
                        })
                      }}
                    ></Select>
                  ) : (
                    <StartFlex
                      height="40px"
                      bg="#f6f9fe"
                      borderRadius="8px"
                      padding="0 10px"
                    >
                      <Ellipsis color="#6476a0" fontSize="12px">
                        <CurrencyIcon
                          type={currentCard?.name}
                          width="12px"
                          mr="2px"
                        />
                        {currentCard?.account}
                      </Ellipsis>
                    </StartFlex>
                  )}
                </BetweenFlex>
              ) : (
                <BetweenFlex
                  onClick={() => {
                    navigate('/user/accountForm', {
                      state: { accountName: currentCard?.name }
                    })
                  }}
                >
                  <Text color="#ff3636" fontSize="14px">
                    {t('未绑定')}
                    {currentCard?.alias}
                    {currentCard?.name === 'alipay' ? t('账户') : t('钱包')}
                  </Text>
                  <StartFlex width="auto">
                    <Text color="active" fontSize="12px" mr="2px">
                      {t(`添加${currentCard?.alias}`)}
                      {currentCard?.name === 'alipay'
                        ? t('账户')
                        : t('钱包地址')}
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
            <BetweenFlex mt="8px">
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
                <Text color="#ff8f9d" fontSize="12px" mt="4px">{t(`本次提款超过24小时免费提款次数，需收取${feesData?.fee_rate_percent || 0}%的手续费`)}</Text>
              )}
            </Flex>
            <ColumnFlex>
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
            </ColumnFlex>
            {renderTabs()}
          </>
        )}
      </StartFlex>
      <CenterFlex height="auto" mb="10px" mt="15px">
        <Button
          type="button"
          height="40px"
          width="100%"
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
        {['bopay', 'kkpay'].includes(currentCard?.name) && (
          <Button
            type="button"
            height="40px"
            width="100%"
            borderRadius="8px"
            mr="10px"
            bg="#e1f1ff"
            onClick={() => {
              if (currentCard?.name === 'kkpay') {
                dispatch(fetchKkpayBuyUrl())
                  .then(res => {
                    window._open(res?.url, '_blank')
                  })
                  .catch(error => {
                    error && Toast.fail(error.message, 2)
                  })
              } else if (currentCard?.name === 'bopay') {
                dispatch(fetchBopayBuyUrl())
                  .then(res => {
                    window._open(res?.url, '_blank')
                  })
                  .catch(error => {
                    error && Toast.fail(error.message, 2)
                  })
              }
            }}
          >
            <Icon2
              className={'icon-chushou'}
              color="active"
              style={{ fontSize: 13 }}
            />
            <Text color="active" fontSize="14px" ml="4px">
              {t(`出售${currentCard?.alias}`)}
            </Text>
          </Button>
        )}
        <Button
          width="100%"
          color="white"
          fontSize="14px"
          fontWeight="bold"
          type="submit"
          disabled={!isActived || !isPassed}
          onClick={e => {
            e.preventDefault()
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
            bg={isActived && isPassed ? 'active' : '#c5cee0'}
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
      <StartFlex height="auto" pb="15px">
        <Text fontSize="12px" color="#575e71" lineHeight="20px">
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
    </Form>
  )
}

const WithdrawalCom = props => {
  const { w_type } = props
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { address_confirmed, securityBoundVerifiedList = [] } = useSelector(
    state => state.user
  )
  const withdrawal = useSelector(state => state.withdrawal)
  const { currency } = useSelector(state => state.wallet)
  const min = withdrawal[CURRENCY_MIN_WITHDRAW[currency]] || 0
  const max = withdrawal[CURRENCY_MAX_WITHDRAW[currency]] || 0
  const { cards = [] } = useSelector(state => state.cards)
  const { handleOpenBindingAddress } = useCheckBinding()
  const cardFilters = cards
    .filter(i => i.can_transfer)
    .filter(i =>
      ['alipay', 'kkpay', 'bopay', 'gopay', 'topay', 'okpay', 'bank'].includes(
        i.name
      )
    )
  const defaultCard =
    cardFilters.find(s => s.confirmed) ||
    cardFilters.find(s => s.name === 'alipay') ||
    cardFilters[0]

  const initialValues = {
    currency: Number(currency),
    wp_password: '',
    amount: '',
    channel_name: defaultCard?.name || '',
    gateway_name:
      (['alipay', 'bank'].includes(defaultCard?.name)
        ? 'kkpay'
        : defaultCard?.name) || '',
    account: defaultCard?.account || '',
    card_id: defaultCard?.id || '',
    w_type
  }

  const Com = withHashWithdrawal({
    initialValues: initialValues,
    tabList: securityBoundVerifiedList.filter(i => i.value !== 'security'),
    isControlTab: true,
    validationSchema: () => withdrawFaitSchema(min, max),
    onSuccess: ({ data }) => {
      dispatch(setResultData(data))
      dispatch(setWithdrawalStatus('info'))
      // Toast.success('提款预计2小时内到账耐心等待', 2)
    },
    onError: ({ error, values, props }) => {
      if ([40034, 40035].includes(error.code)) {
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
        error && Toast.fail(error.message, 2)
      }
    }
  })(WithdrawalForm)
  return useMemo(() => {
    return (
      <Com
        {...props}
        min={min}
        defaultCard={defaultCard}
        cardFilters={cardFilters}
      />
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [min, w_type])
}

export default withData({
  action: fetchWithdrawalsLimit,
  Loading: null
})(WithdrawalCom)
