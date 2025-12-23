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
  const { data = {} } = location.state || {}

  console.log(data, 'data')
  // 直接使用传递过来的完整数据

  // 设置表单字段值
  useEffect(() => {
    if (!setFieldValue) return

    /**
 * 
 *   to_address: values.to_address,
              unit_price: currentBandwidthPrice(),
              bandwidthQuantity: values.bandwidthQuantity,
              duration: values.time,
              amount: currentAmount()?.price,
              currency: values.currency,
              op_type: 0,
              type: 0,
              lease_type: 1,
              // 原价
              original_price: currentAmount()?.price * 2
 */
    setFieldValue('to_address', data.to_address)
    setFieldValue('op_type', 0)
    setFieldValue('unit_price', data.unit_price)
    setFieldValue('amount', data.amount)
    setFieldValue('duration', data.duration)
    setFieldValue('currency', Number(data.currency))
    setFieldValue('type', 0)
    setFieldValue('lease_type', 1)
    setFieldValue('nums', data.bandwidthQuantity)
  }, [
    setFieldValue,
    data.to_address,
    data.bandwidthQuantity,
    data.unit_price,
    data.amount,
    data.duration,
    data.currency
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
              {data.amount} {CURRENCY_UNIT[data.currency]}
              <Icon
                className="icon-copy"
                color="active"
                ml="5px"
                fontSize="16px"
                onClick={() => {
                  navigator.clipboard.writeText(
                    data.amount + ' ' + CURRENCY_UNIT[data.currency]
                  )
                  Toast.success('复制成功')
                }}
                style={{
                  cursor: 'pointer'
                }}
              />
            </Text>
            <Text color="#AAB7CF" fontSize="12px">
              ( {t('原价')} {data.original_price} {CURRENCY_UNIT[data.currency]}
              )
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
              {data.to_address}
            </Text>
          </ColumnFlex>
          <ColumnFlex
            style={{
              alignItems: 'flex-start'
            }}
          >
            <BetweenFlex>
              <Label color="#AAB7CF" fontSize="12px">
                {t('带宽数量')}
              </Label>
              <Text color="active" fontSize="12px">
                {data.bandwidthQuantity}
                {t('带宽')}
              </Text>
            </BetweenFlex>
            <Text color="#909FBB" fontSize="10px">
              {t('注')}:{t('接收带宽后,请在10分钟内使用')}。
            </Text>
          </ColumnFlex>
          <BetweenFlex>
            <Label color="#AAB7CF" fontSize="12px">
              {t('单价')}
            </Label>
            <Text color="active" fontSize="12px">
              {data.unit_price} sun
            </Text>
          </BetweenFlex>
          <BetweenFlex>
            <Label color="#AAB7CF" fontSize="12px">
              {t('租用时间')}
            </Label>
            <Text color="#909FBB" fontSize="12px">
              <Time time={data.duration} t={t} />
            </Text>
          </BetweenFlex>
          <ColumnFlex>
            <BetweenFlex>
              <Label color="#AAB7CF" fontSize="12px">
                {t('支付方式')}
              </Label>
              <Text color="#909FBB" fontSize="12px">
                <Payment currency={data.currency} t={t} />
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
    data.amount,
    data.currency,
    data.original_price,
    data.to_address,
    data.bandwidthQuantity,
    data.unit_price,
    data.duration,
    handleSubmit,
    isActived
  ])
}

export default function BandwidthConfirm() {
  const { t } = useTranslation()
  const location = useLocation()
  const { type, confirmData = {} } = location.state || {}
  const { transferBuy } = confirmData || {}
  console.log(location.state, 'location.state')
  const job_id = transferBuy?.job_id || undefined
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
    next: 'buyBandwidth',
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
      navigate('/user/energy_rental?tabIndex=Bandwidth')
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
