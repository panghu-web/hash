import React, { useMemo } from 'react'
import styled from 'styled-components'
import { BetweenFlex, Button, ColumnFlex, StartFlex, Text } from 'components/El'
import { Form } from 'formik'
import { FormFooter } from '../components/FormFooter'
import { EnergyRentalProvider } from '../contexts/EnergyRentalContext'
import withForm from 'hoc/withForm'
import FormField from 'components/FormField'
import { useTranslation } from 'react-i18next'
import { useBandwidthRental } from 'hooks/useBandwidthRental'
import Select from 'components/Select'
import { QRCodeCanvas } from 'qrcode.react'
import { Toast } from 'antd-mobile'
import Icon from 'components/IconFont2'
import { setShowModal } from 'slices/ui'
import { useDispatch } from 'react-redux'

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
const FormContent = ({ errors, touched, setFieldValue, isActived, values }) => {
  const { t } = useTranslation()
  const {
    currentBandwidthPrice,
    currentAmount,
    amount,
    transfer_bd_address
  } = useBandwidthRental(values)
  const timeOptions = [{ label: '1小时', value: 60 }]
  const dispatch = useDispatch()
  return (
    <Form style={{ width: '100%', height: '100%' }}>
      <ColumnFlex
        style={{
          gap: '15px'
        }}
      >
        {/* 智能购买表单 */}
        <ColumnFlex style={{ gap: '5px' }}>
          <ColumnFlex style={{ gap: '5px' }}>
            <StartFlex>
              <Title>带宽数量</Title>
            </StartFlex>
            <StartFlex
              height="auto"
              style={{
                position: 'relative'
              }}
            >
              <FormField
                placeholder={t('单笔5,000~10,000,000')}
                inputType="positiveInt"
                name="bandwidthQuantity"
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
          <>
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

            <ColumnFlex>
              <StartFlex height="auto">
                <Text
                  color="#575E71"
                  fontSize="12px"
                  style={{
                    borderLeft: '3px solid #5180F6',
                    paddingLeft: '5px'
                  }}
                >
                  {t('请确认接受带宽的地址已经被激活，否则不能接受带宽。')}
                </Text>
              </StartFlex>
              <ColumnFlex
                bg="#F6F9FE"
                padding="10px"
                style={{ gap: '10px', marginTop: '10px' }}
              >
                <StartFlex>
                  <Text color="#575E71" fontSize="12px">
                    {t('向下方地址转账')}
                  </Text>
                </StartFlex>
                <ColumnFlex>
                  <Text fontSize="18px" color="active">
                    {amount().find(item => item.unit === 'TRX')?.price} TRX
                    <Icon
                      className="icon-copy"
                      style={{
                        fontSize: '16px',
                        marginLeft: '5px'
                      }}
                      onClick={() => {
                        Toast.success(t('复制成功'))
                        navigator.clipboard.writeText(
                          `${
                            amount().find(item => item.unit === 'TRX')?.price
                          } TRX`
                        )
                      }}
                    />
                  </Text>
                  <Text>{t('或')}</Text>
                  <Text color="active" fontSize="18px">
                    {amount().find(item => item.unit === 'USDT')?.price} USDT
                    <Icon
                      className="icon-copy"
                      style={{
                        fontSize: '16px',
                        marginLeft: '5px'
                      }}
                      onClick={() => {
                        Toast.success(t('复制成功'))
                        navigator.clipboard.writeText(
                          `${
                            amount().find(item => item.unit === 'USDT')?.price
                          } USDT`
                        )
                      }}
                    />
                  </Text>
                  <Text color="#909FBB" fontSize="12px">
                    ({t('原价')}: {currentAmount()?.price * 2}{' '}
                    {currentAmount()?.unit})
                  </Text>
                </ColumnFlex>
                <BetweenFlex>
                  <Text color="#575E71" fontWeight="600">
                    {t('订单信息')}
                  </Text>
                  <Text color="active" fontSize="12px">
                    {values.bandwidthQuantity}
                    {t('带宽')},
                    {values.time === 60
                      ? `${values.time || 60}${t('分钟')}`
                      : `${values.time}${t('天')}`}
                  </Text>
                </BetweenFlex>
                <BetweenFlex>
                  <Text color="#575E71" fontWeight="600">
                    {t('平台地址')}
                  </Text>
                  <Text
                    onClick={() => {
                      dispatch(
                        setShowModal({
                          type: 'PreBindingAddress',
                          extra: {
                            entrance: 'exchange',
                            title: '转账兑换前必读',
                            activeTab: '转账兑换前必读',
                            hideTab: true,
                            directClose: true,
                            values: {}
                          } // mine(个人中心)、register(注册)
                        })
                      )
                    }}
                    color="#FF3636"
                    fontSize="12px"
                  >
                    {t('请勿使用交易所提到该地址')}
                  </Text>
                </BetweenFlex>
                <BetweenFlex bg="#fff" borderRadius="8px" padding="10px">
                  <Text color="#575E71" fontSize="12px">
                    {transfer_bd_address}
                  </Text>
                  <Icon
                    className="icon-copy"
                    color="active"
                    onClick={() => {
                      Toast.success(t('复制成功'))
                      navigator.clipboard.writeText(transfer_bd_address)
                    }}
                    style={{
                      fontSize: '16px',
                      marginLeft: '5px'
                    }}
                  />
                </BetweenFlex>
                <QRCodeCanvas
                  size={130}
                  value={transfer_bd_address}
                  style={{ margin: '0 auto' }}
                />
              </ColumnFlex>
            </ColumnFlex>
          </>
        </ColumnFlex>
      </ColumnFlex>
      <FormFooter />
    </Form>
  )
}

const WrappedForm = ({ errors, touched, setFieldValue, values, isActived }) => {
  return useMemo(() => {
    return (
      <EnergyRentalProvider values={values} type="transfer">
        <FormContent
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
          isActived={isActived}
          values={values}
        />
      </EnergyRentalProvider>
    )
  }, [values, errors, touched, setFieldValue, isActived])
}

const EnvelopeForm = () => {
  const FormComponent = withForm({
    initialValues: {
      time: 60,
      address: '',
      bandwidthQuantity: 5000,
      currency: '1'
    }
  })(WrappedForm)
  return (
    <Layout>
      <FormComponent />
    </Layout>
  )
}

export default EnvelopeForm
