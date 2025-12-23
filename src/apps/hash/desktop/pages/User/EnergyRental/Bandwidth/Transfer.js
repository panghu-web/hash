import React, { useMemo } from 'react'
import styled from 'styled-components'
import { BetweenFlex, ColumnFlex, StartFlex, Text } from 'components/El'
import { Form } from 'formik'
import { EnergyRentalProvider } from 'components/EnergyRental/contexts/EnergyRentalContext'
import withForm from 'hoc/withForm'
import { useTranslation } from 'react-i18next'
import { useBandwidthRental } from 'hooks/useBandwidthRental'
import { QRCodeCanvas } from 'qrcode.react'
import { Toast } from 'antd-mobile'
import Icon from 'components/IconFont2'
import BandwidthQuantityTransfer from '../components/BandwidthQuantityTransfer'
import { useDispatch } from 'react-redux'
import { setShowModal } from 'slices/ui'

const Layout = styled(ColumnFlex)`
  box-sizing: border-box;
  position: relative;
  margin: 20px 0;
`

// 标题样式
export const Title = styled(Text)`
  font-size: 14px;
  font-weight: 600;
`

// 内部组件，用于访问Context和hooks
const FormContent = ({ errors, touched, setFieldValue, isActived, values }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const {
    currentBandwidthPrice,
    currentAmount,
    amount,
    transfer_bd_address
  } = useBandwidthRental(values)

  return (
    <Form style={{ width: '100%', height: '100%' }}>
      <BetweenFlex
        style={{
          gap: '15px',
          flex: 1,
          alignItems: 'flex-start'
        }}
      >
        {/* 左侧表单区域 */}
        <ColumnFlex width="60%" style={{ gap: '15px' }}>
          <BandwidthQuantityTransfer
            errors={errors}
            touched={touched}
            setFieldValue={setFieldValue}
            values={values}
            currentBandwidthPrice={currentBandwidthPrice}
          />
        </ColumnFlex>

        {/* 右侧信息区域 */}
        <ColumnFlex width="40%">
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
                      `${amount().find(item => item.unit === 'TRX')?.price} TRX`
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
      </BetweenFlex>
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

const BandwidthTransfer = () => {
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

export default BandwidthTransfer
