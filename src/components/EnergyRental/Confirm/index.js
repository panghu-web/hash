import React, { useMemo, useEffect } from 'react'
import { navigate, useLocation } from '@reach/router'
import { BetweenFlex, ColumnFlex, StartFlex, Text } from 'components/El'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Header } from 'components/Header'
import Icon from 'components/IconFont'
import { useSelector } from 'react-redux'
import { CURRENCY_BALANCE, CURRENCY_UNIT } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'
import { Form } from 'formik'
import { SplitInputField } from 'components/FormField'
import { FormConfirmFooter } from '../components/FormFooter'
import withEnergy from 'hoc/withEnergy'
import { Toast } from 'antd-mobile'

const Layout = styled(ColumnFlex)`
  box-sizing: border-box;
  position: relative;
  background: #f5f7fa;
  min-height: 100vh;
  padding: 44px 10px 80px 10px;
`
const Label = styled(Text)`
  color: #6476a0;
  font-size: 14px;
  font-weight: 600;
`

/**
 *
 * @param {*} time 分钟数
 * @returns 小时 天
 */
const Time = React.memo(({ time, t }) => {
  if (time < 60) {
    return (
      <Text color="active">
        {time} <Text color="#909FBB">{t('分钟')}</Text>
      </Text>
    )
  } else if (time < 1440) {
    return (
      <Text color="active">
        {Math.ceil(time / 60)} <Text color="#909FBB">{t('小时')}</Text>
      </Text>
    )
  } else {
    return (
      <Text color="active">
        {time / 1440} <Text color="#909FBB">{t('天')}</Text>
      </Text>
    )
  }
})

// 支付方式
const Payment = React.memo(({ currency, t }) => {
  const { account = {} } = useSelector(state => state.user)

  return (
    <StartFlex
      style={{
        gap: '5px'
      }}
    >
      <CurrencyIcon type={currency} width="18px" />
      <Text>{CURRENCY_UNIT[currency]}</Text>(
      <Text color="active">{account[CURRENCY_BALANCE[currency]]}</Text>
      <Text>{t('可用')}</Text>)
    </StartFlex>
  )
})

const FormContext = ({
  renderTabs,
  handleSubmit,
  isActived,
  setFieldValue,
  type
}) => {
  const { t } = useTranslation()
  const location = useLocation()
  const { confirmData, type: pageType } = location.state || {}

  // 直接使用传递过来的完整数据
  const {
    formValues = {},
    addressInfo = {},
    priceData = {},
    energyNums = 65000
  } = confirmData || {}

  const { pens = 1, time = 60, currency } = formValues

  const {
    finalPrice = '0.000 CNY',
    originalPrice = '0.00 CNY',
    unitPrice = 0,
    totalAmount = 0
  } = priceData

  // 根据页面类型设置正确的API type值
  const getApiType = pageType => {
    switch (pageType) {
      case 'activation':
        return 3 // 激活地址
      case 'balance':
        return 0 // 余额购买
      case 'transfer':
        return 2 // 转账购买（推测）
      case 'intelligent':
        return 1 // 智能购买
      case 'bandwidth':
        return 0 // 带宽租赁使用余额方式
      default:
        return 0
    }
  }

  // 设置表单字段值
  useEffect(() => {
    if (!setFieldValue) return

    // 如果有 apiParams，优先使用（新的数据格式）
    if (confirmData?.apiParams) {
      const {
        to_address,
        address_num,
        op_type,
        transaction_num,
        unit_price,
        amount,
        duration,
        currency: apiCurrency,
        type: apiType,
        buy_type,
        nums,
        include_bd,
        job_id,
        lease_type
      } = confirmData.apiParams

      setFieldValue('to_address', to_address)
      setFieldValue('address_num', address_num)
      setFieldValue('op_type', op_type)
      setFieldValue('transaction_num', transaction_num)
      setFieldValue('unit_price', unit_price)
      setFieldValue('amount', amount)
      setFieldValue('duration', duration)
      setFieldValue('currency', apiCurrency)
      setFieldValue('type', apiType)

      // 设置新增的参数
      if (buy_type !== undefined) {
        setFieldValue('buy_type', buy_type)
      }
      if (nums !== undefined) {
        setFieldValue('nums', nums)
      }
      if (include_bd !== undefined) {
        setFieldValue('include_bd', include_bd)
      }
      if (job_id !== undefined && buy_type === 0) {
        setFieldValue('job_id', job_id)
      }
      if (lease_type !== undefined) {
        setFieldValue('lease_type', lease_type)
      }
    } else {
      // 兼容旧的数据格式
      if (!unitPrice) return

      setFieldValue('to_address', addressInfo.toAddress)
      setFieldValue('address_num', addressInfo.addressNum)
      setFieldValue('op_type', addressInfo.opType)
      // 激活地址的 transaction_num 固定为 1，其他类型使用 pens
      setFieldValue('transaction_num', pageType === 'activation' ? 1 : pens)
      setFieldValue('unit_price', unitPrice)
      setFieldValue('amount', totalAmount)
      setFieldValue('duration', time)
      setFieldValue('currency', Number(currency))
      setFieldValue('type', getApiType(pageType)) // 根据页面类型设置正确的type
      setFieldValue('buy_type', 0) // 兼容旧格式时默认为按笔数购买
    }
  }, [
    setFieldValue,
    confirmData,
    addressInfo.toAddress,
    addressInfo.validAddressNum,
    addressInfo.opType,
    pens,
    unitPrice,
    totalAmount,
    time,
    currency,
    pageType,
    addressInfo.addressNum
  ])

  return useMemo(() => {
    return (
      <Form style={{ width: '100%', height: 'auto', padding: '10px 0' }}>
        <ColumnFlex
          style={{
            boxShadow: '0px 0px 12px 0px #CFDFF0',
            borderRadius: '10px',
            padding: '20px',
            background: '#fff',
            gap: '10px'
          }}
        >
          <ColumnFlex>
            <Text>{t('支付金额')}</Text>
            <Text color="active" fontSize="20px" fontWeight="bold">
              {finalPrice}
              <Icon
                className="icon-copy"
                color="active"
                ml="5px"
                fontSize="16px"
                onClick={() => {
                  navigator.clipboard.writeText(finalPrice)
                  Toast.success('复制成功')
                }}
                style={{
                  cursor: 'pointer'
                }}
              />
            </Text>
            <Text color="#AAB7CF" fontSize="12px">
              ( {t('原价')} {originalPrice} )
            </Text>
          </ColumnFlex>
          <ColumnFlex
            style={{
              alignItems: 'flex-start'
            }}
          >
            <Label color="#AAB7CF" fontSize="12px">
              {t('接收地址')}
            </Label>
            <Text color="#909FBB" fontSize="12px">
              {addressInfo.opType === 1
                ? `${addressInfo.validAddressNum}个有效地址`
                : addressInfo.toAddress}
            </Text>
          </ColumnFlex>
          <ColumnFlex
            style={{
              gap: '5px'
            }}
          >
            <BetweenFlex>
              <Label color="#AAB7CF" fontSize="12px">
                {pageType === 'activation'
                  ? t('激活地址')
                  : pageType === 'intelligent'
                  ? t('监控笔数')
                  : t('租赁笔数')}
              </Label>
              {pageType === 'activation' ? (
                <Text color="#909FBB" fontSize="14px">
                  <Text color="active" fontSize="14px">
                    {addressInfo.validAddressNum}
                  </Text>
                  {t('个地址')}
                </Text>
              ) : pageType === 'intelligent' ? (
                <Text color="#909FBB" fontSize="14px">
                  <Text color="active" fontSize="14px">
                    {pens}
                  </Text>
                  {t('笔监控')}
                </Text>
              ) : (
                <Text
                  color="#909FBB"
                  fontSize="14px"
                  style={{
                    textSpacing: '1px'
                  }}
                >
                  <Text color="active" fontSize="14px">
                    {pens}
                  </Text>
                  {t('笔')} ≈
                  <Text color="active" fontSize="14px" ml="5px">
                    {energyNums} {t('能量')}
                  </Text>
                </Text>
              )}
            </BetweenFlex>
            <StartFlex>
              <Text color="#909FBB" fontSize="10px">
                {pageType === 'activation'
                  ? t('注：地址激活后才能接收能量，每个地址只需激活一次。')
                  : pageType === 'intelligent'
                  ? t('注：智能监控将自动为您的地址代充TRX，保证转账成功。')
                  : t('注：接收能量后，请在一个小时内使用。')}
              </Text>
            </StartFlex>
          </ColumnFlex>
          {pageType !== 'activation' && pageType !== 'intelligent' && (
            <BetweenFlex>
              <Label color="#AAB7CF" fontSize="12px">
                {t('租用时间')}
              </Label>
              <Text color="#909FBB" fontSize="12px">
                <Time time={time} t={t} />
              </Text>
            </BetweenFlex>
          )}
          <ColumnFlex>
            <BetweenFlex>
              <Label color="#AAB7CF" fontSize="12px">
                {t('支付方式')}
              </Label>
              <Text color="#909FBB" fontSize="12px">
                <Payment currency={currency} t={t} />
              </Text>
            </BetweenFlex>
            <BetweenFlex height="auto" color="#333" fontSize="12px">
              <Text lineHeight="30px" color="#575e71" fontSize="14px">
                {t('资金密码')}
              </Text>

              <Text
                fontSize="14px"
                color="active"
                onClick={() => navigate('/user/reset_wp')}
              >
                {t('忘记资金密码')}？
              </Text>
            </BetweenFlex>
            <SplitInputField />
          </ColumnFlex>
        </ColumnFlex>
        <FormConfirmFooter onSubmit={handleSubmit} isActived={isActived} />
      </Form>
    )
  }, [
    t,
    finalPrice,
    originalPrice,
    addressInfo.opType,
    addressInfo.validAddressNum,
    addressInfo.toAddress,
    pageType,
    pens,
    energyNums,
    time,
    currency,
    handleSubmit,
    isActived
  ])
}

const nextMap = {
  balance: 'buyEnergy',
  transfer: 'buyEnergy',
  activation: 'activeAddress',
  intelligent: 'buyEnergySmart',
  bandwidth: 'buyBandwidth'
}

// 添加页面路由映射
const pageMap = {
  balance: '/user/energy_rental?tabIndex=Energy&type=Balance',
  activation: '/user/energy_rental?tabIndex=Energy&type=Activation',
  intelligent: '/user/energy_rental?tabIndex=Energy&type=Intelligent',
  bandwidth: '/user/energy_rental?tabIndex=Bandwidth'
}

export default function EnergyRentalConfirm() {
  const { t } = useTranslation()
  const location = useLocation()
  const { type, confirmData = {} } = location.state || {}
  const { transferBuy } = confirmData || {}
  console.log(location.state, 'location.state')
  const job_id = transferBuy?.buy_type === 0 ? transferBuy?.job_id : undefined
  // 根据页面类型设置不同的标题和成功消息
  const getTitle = () => {
    switch (type) {
      case 'activation':
        return t('确认激活信息')
      case 'intelligent':
        return t('确认监控信息')
      case 'bandwidth':
        return t('确认带宽租赁信息')
      default:
        return t('确认购买信息')
    }
  }

  const getSuccessMessage = () => {
    switch (type) {
      case 'activation':
        return '创建激活地址成功'
      case 'intelligent':
        return '智能监控设置成功'
      case 'bandwidth':
        return '带宽租赁成功'
      default:
        return '创建订单成功'
    }
  }

  const FormComponent = withEnergy({
    next: nextMap[type],
    initialValues: {
      pens: 1,
      time: 60,
      job_id,
      wp_password: '' // 资金密码字段
    },
    tabList: [
      {
        label: '手机验证',
        value: 'phone'
      },
      {
        label: '邮箱验证',
        value: 'email'
      },
      {
        label: '谷歌验证',
        value: 'google'
      }
    ],
    isControlTab: true,
    onSuccess: ({ props, values, data }) => {
      Toast.success(data?.message || `${getSuccessMessage()}`)
      // 根据类型跳转到对应页面
      navigate(pageMap[type] || '/user/energy_rental')
    },
    onError: ({ error }) => {
      console.log(error.message, 'error111')

      error && Toast.fail(error.message || '发起失败')
    }
  })(FormContext)
  return (
    <Layout>
      <Header title={getTitle()} right={<></>} />
      <FormComponent />
    </Layout>
  )
}
