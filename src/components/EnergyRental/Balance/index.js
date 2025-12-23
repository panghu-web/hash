import React, { useCallback, useMemo } from 'react'
import styled from 'styled-components'
import { ColumnFlex, Text } from 'components/El'
import { Form } from 'formik'
import CurrencyChoose from 'components/EnergyRental/components/CurrencyChoose'
import { FormFooter } from '../components/FormFooter'
import ReceivingAddress from '../components/ReceivingAddress'
import OrderInformation from '../components/OrderInformation'
import { navigate, useLocation } from '@reach/router'
import { EnergyRentalProvider } from '../contexts/EnergyRentalContext'
import { useEnergyRentalEnhanced } from '../../../hooks/useEnergyRental'
import withForm from 'hoc/withForm'
import { Toast } from 'antd-mobile'
import useStartBehavior from 'hooks/useStartBehavior'
import TransfersNumberOfBalance from '../components/TransfersNumberOfBalance'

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
  const { startEnergyRentalConfirm } = useStartBehavior()
  const rentalData = useEnergyRentalEnhanced(values, { setFieldValue })
  const [addressStatus, setAddressStatus] = React.useState({
    active_address: [],
    inactive_address: [],
    invalid_address: []
  })

  const handleSubmit = useCallback(() => {
    // 检查是否有地址输入
    if (!values.address && !values.batch_address) {
      Toast.fail('请输入接收地址', 3)
      return
    }

    // 根据接口返回的验证结果判断
    if (
      addressStatus.invalid_address &&
      addressStatus.invalid_address.length > 0
    ) {
      Toast.fail(
        `检测到 ${addressStatus.invalid_address.length} 个无效地址，请删除再确认`,
        3
      )
      return
    }
    // 地址验证通过，导航到确认页面

    startEnergyRentalConfirm({
      callback: () => {
        // 地址验证通过，导航到确认页面
        navigate('/energy_rental_confirm', {
          state: {
            confirmData: rentalData.confirmPageData,
            type: 'balance' // 添加类型信息
          }
        })
      }
    })
  }, [
    values.address,
    values.batch_address,
    addressStatus.invalid_address,
    startEnergyRentalConfirm,
    rentalData.confirmPageData
  ])
  return useMemo(() => {
    return (
      <Form style={{ width: '100%', height: '100%' }}>
        <ColumnFlex
          style={{
            gap: '5px'
          }}
        >
          <ReceivingAddress
            errors={errors}
            touched={touched}
            onAddressStatusChange={setAddressStatus}
          />
          <TransfersNumberOfBalance
            errors={errors}
            discountU={rentalData.discountU}
            touched={touched}
            setFieldValue={setFieldValue}
            values={values}
          />

          <OrderInformation />
          <CurrencyChoose
            setFieldValue={setFieldValue}
            onCurrencyChange={currency => {
              console.log('Selected currency:', currency)
            }}
          />
        </ColumnFlex>
        <FormFooter isActived={isActived} onSubmit={handleSubmit} />
      </Form>
    )
  }, [
    errors,
    touched,
    rentalData.discountU,
    setFieldValue,
    values,
    isActived,
    handleSubmit
  ])
}

const WrappedForm = ({ errors, touched, setFieldValue, values, isActived }) => {
  return useMemo(() => {
    return (
      <EnergyRentalProvider values={values} type="balance">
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
  const location = useLocation()
  const repeatOrder = location?.state?.repeatOrder

  // 根据repeatOrder数据设置初始值
  const getInitialValues = () => {
    if (repeatOrder) {
      return {
        time: repeatOrder.time || 60,
        pens: repeatOrder.pens || 1,
        address: repeatOrder.address || '',
        batch_address: repeatOrder.batch_address || '',
        currency: repeatOrder.currency?.toString() || '1'
      }
    }

    return {
      time: 60,
      pens: 1,
      address: '',
      batch_address: '',
      include_bd: false,
      buy_type: 0, // 0 按次数购买  1 按数量购买
      energy: 50000 // 能量数量
    }
  }

  const FormComponent = withForm({
    initialValues: getInitialValues()
  })(WrappedForm)

  return (
    <Layout>
      <FormComponent />
    </Layout>
  )
}
export default EnvelopeForm
