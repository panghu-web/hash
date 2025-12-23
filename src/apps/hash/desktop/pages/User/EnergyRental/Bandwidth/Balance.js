import React, { useCallback, useEffect, useMemo } from 'react'
import styled from 'styled-components'
import { BetweenFlex, Button, ColumnFlex, StartFlex, Text } from 'components/El'
import { Form } from 'formik'
import CurrencyChoose from 'components/EnergyRental/components/CurrencyChoose'
import { EnergyRentalProvider } from 'components/EnergyRental/contexts/EnergyRentalContext'
import { useBandwidthRental } from 'hooks/useBandwidthRental'
import withForm from 'hoc/withForm'
import { Toast } from 'antd-mobile'
import useStartBehavior from 'hooks/useStartBehavior'
import { useTranslation } from 'react-i18next'
import FormField from 'components/FormField'
import Select from 'components/Select'
import { FormFooter } from '../components/FormFooter'
import { setShowModal } from 'slices/ui'
import { useDispatch } from 'react-redux'
import { useLocation } from '@reach/router'
import { Tooltip } from 'antd'
import IconFont from 'components/IconFont2'
const Layout = styled(ColumnFlex)`
  box-sizing: border-box;
  position: relative;
  padding: 10px 10px 20px;
`
// 标题样式
export const Title = styled(Text)`
  font-size: 14px;
  font-weight: 600;
`

// 内部组件，用于访问Context和hooks
const FormContent = ({
  errors,
  touched,
  setFieldValue,
  isActived,
  values = {}
}) => {
  const dispatch = useDispatch()
  const {
    currentBandwidthPrice,
    currentAmount,
    estimatedTransactions,
    timeOptions
  } = useBandwidthRental(values)
  const { startEnergyRentalConfirm } = useStartBehavior()
  const { t } = useTranslation()

  // 初始化时间选项 高转低时 选择第一个选项
  useEffect(() => {
    if (
      values.bandwidthQuantity > 99000 &&
      values?.time !== timeOptions[0].value &&
      values?.time < 3 * 1440
    ) {
      setFieldValue('time', timeOptions[0].value)
    }
  }, [setFieldValue, timeOptions, values.bandwidthQuantity, values.time])
  const handleSubmit = useCallback(() => {
    // 检查是否有地址输入
    if (!values.to_address) {
      Toast.fail('请输入接收地址', 3)
      return
    }

    // 地址验证通过，导航到确认页面

    startEnergyRentalConfirm({
      callback: () => {
        // 地址验证通过，导航到确认页面
        dispatch(
          setShowModal({
            type: 'BandwidthRentalConfirm',
            extra: {
              title: '购买信息确认',
              styles: {
                overflow: 'auto',
                maxHeight: '600px'
              },
              confirmData: {
                to_address: values.to_address,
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
              }
            }
          })
        )
      }
    })
  }, [
    values.to_address,
    values.bandwidthQuantity,
    values.time,
    values.currency,
    startEnergyRentalConfirm,
    dispatch,
    currentBandwidthPrice,
    currentAmount
  ])
  return useMemo(() => {
    return (
      <Form style={{ width: '100%', height: '100%' }}>
        <BetweenFlex
          style={{
            gap: '15px',
            flex: 1,
            alignItems: 'flex-start'
          }}
        >
          <ColumnFlex
            width="60%"
            style={{
              gap: '5px'
            }}
          >
            <ColumnFlex style={{ gap: '5px' }}>
              <BetweenFlex>
                <Title>{t('接收地址')}</Title>
              </BetweenFlex>
              <ColumnFlex>
                <FormField
                  placeholder={t('请输入收地址')}
                  name="to_address"
                  type="text"
                  errors={errors}
                  touched={touched}
                />
              </ColumnFlex>
            </ColumnFlex>
            <ColumnFlex style={{ gap: '5px' }}>
              <BetweenFlex>
                <StartFlex width="auto" style={{ gap: '5px' }}>
                  <Title>带宽数量</Title>
                  <Tooltip
                    title={
                      <>
                        1. 如果转出的目的地址已有USDT：
                        <br />
                        能量需求：64,285 能量(无能量需要燃烧大约13.5TRX)
                        <br />
                        带宽需求：350 带宽
                        <br />
                        2. 如果转出的目的地址没有USDT：
                        <br />
                        能量需求：130,285能量(无能量需要燃烧大约27.7TRX)
                        <br />
                        带宽需求：350 带宽
                        <br />
                        3.带宽是12小时恢复机制，购买1天以上一天可以使用2次
                      </>
                    }
                  >
                    <IconFont
                      className="icon-wwc"
                      color="active"
                      style={{ fontSize: '14px' }}
                    />
                  </Tooltip>
                </StartFlex>
                <Text color="#909FBB" fontSize="12px">
                  {t('预估可转账')}:{estimatedTransactions()} {t('次')}
                </Text>
              </BetweenFlex>
              <StartFlex
                height="auto"
                style={{
                  position: 'relative'
                }}
              >
                <FormField
                  placeholder={t('单笔5,000~10,000,000')}
                  name="bandwidthQuantity"
                  inputType="positiveInt"
                  type="number"
                  style={{
                    color: '#4080FF'
                  }}
                  errors={errors}
                  touched={touched}
                  suffix="custom"
                  min={5000}
                  max={2680000}
                />
              </StartFlex>
              <StartFlex style={{ gap: '10px' }}>
                {[
                  {
                    label: '5000',
                    value: 5000
                  },
                  {
                    label: '1万',
                    value: 10000
                  },
                  {
                    label: '5万',
                    value: 50000
                  },
                  {
                    label: '10万',
                    value: 100000
                  }
                ].map(item => {
                  return (
                    <Button
                      key={item.value}
                      height="auto"
                      padding="5px"
                      bg="#E1F1FF"
                      onClick={() => {
                        setFieldValue('bandwidthQuantity', item.value)
                      }}
                      style={{
                        borderRadius: '4px'
                      }}
                    >
                      <Text color="active">{item.label}</Text>
                    </Button>
                  )
                })}
              </StartFlex>
            </ColumnFlex>
            <BetweenFlex style={{ gap: '10px', flex: 1 }}>
              <ColumnFlex
                style={{
                  alignItems: 'flex-start',
                  gap: '5px'
                }}
              >
                <Text color="#575E71" fontWeight="600">
                  带宽单价
                </Text>
                <StartFlex
                  height="40px"
                  bg="#F5F8FF"
                  padding="5px"
                  borderRadius="8px"
                >
                  {currentBandwidthPrice()} sun
                </StartFlex>
              </ColumnFlex>
              <ColumnFlex
                style={{
                  alignItems: 'flex-start',
                  gap: '5px'
                }}
              >
                <Text color="#575E71" fontWeight="600">
                  {t('租用时间')}
                </Text>
                <Select
                  value={values.time}
                  onChange={value => {
                    setFieldValue('time', value)
                  }}
                  style={{
                    width: '100%',
                    marginBottom: 0
                  }}
                  options={timeOptions}
                />
              </ColumnFlex>
            </BetweenFlex>
            <>
              <BetweenFlex
                style={{
                  borderBottom: '1px solid #E7EBF9',
                  paddingBottom: '10px'
                }}
              >
                <Text color="#575E71">{t('订单信息')}</Text>

                <ColumnFlex width="auto" style={{ alignItems: 'flex-end' }}>
                  <Text color="active">
                    {values.bandwidthQuantity} {t('带宽')}, {t('租用时间')}:{' '}
                    {values.time === 60
                      ? `1${t('小时')}`
                      : values.time >= 1440
                      ? `${Math.ceil(values.time / 1440)}${t('天')}`
                      : `${values.time || 60}${t('分钟')}`}
                  </Text>
                </ColumnFlex>
              </BetweenFlex>
              <BetweenFlex>
                <Text color="#575E71">{t('支付金额')}</Text>
                <ColumnFlex width="auto">
                  <Text color="active">
                    {currentAmount()?.price} {currentAmount()?.unit}
                  </Text>
                  <Text
                    color="#909FBB"
                    fontSize="12px"
                    style={{
                      textDecoration: 'line-through'
                    }}
                  >
                    {currentAmount()?.price * 2} {currentAmount()?.unit}
                  </Text>
                </ColumnFlex>
              </BetweenFlex>
            </>
          </ColumnFlex>
          <ColumnFlex width="40%" style={{ gap: '10px' }}>
            <CurrencyChoose
              setFieldValue={setFieldValue}
              onCurrencyChange={currency => {
                console.log('Selected currency:', currency)
              }}
            />
            <FormFooter isActived={isActived} onSubmit={handleSubmit} />
          </ColumnFlex>
        </BetweenFlex>
      </Form>
    )
  }, [
    t,
    errors,
    touched,
    estimatedTransactions,
    currentBandwidthPrice,
    values.time,
    values.bandwidthQuantity,
    timeOptions,
    currentAmount,
    setFieldValue,
    isActived,
    handleSubmit
  ])
}

const WrappedForm = ({ errors, touched, setFieldValue, values, isActived }) => {
  return (
    <Layout>
      <EnergyRentalProvider values={values} type="bandwidth">
        <FormContent
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
          isActived={isActived}
          values={values}
        />
      </EnergyRentalProvider>
    </Layout>
  )
}
const EnvelopeForm = () => {
  const location = useLocation()
  const repeatOrder = location?.state?.repeatOrder

  // 根据repeatOrder数据设置初始值
  const getInitialValues = () => {
    if (repeatOrder) {
      return {
        to_address: repeatOrder.to_address,
        time: repeatOrder.duration || 60,
        currency: repeatOrder.currency?.toString() || '1',
        bandwidthQuantity: 5000
      }
    } else {
      return {
        time: 60,
        to_address: '',
        bandwidthQuantity: 5000,
        currency: '1'
      }
    }
  }
  const FormComponent = withForm({
    initialValues: getInitialValues()
  })(WrappedForm)

  return <FormComponent />
}
export default EnvelopeForm
