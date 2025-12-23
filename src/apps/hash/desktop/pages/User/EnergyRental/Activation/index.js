import React, { useMemo } from 'react'
import styled from 'styled-components'
import { BetweenFlex, ColumnFlex, StartFlex, Text } from 'components/El'
import { Form } from 'formik'
import CurrencyChoose from 'components/EnergyRental/components/CurrencyChoose'
import { FormFooter } from '../components/FormFooter'
import ReceivingAddress from 'components/EnergyRental/components/ReceivingAddress'
import OrderInformation from '../components/OrderInformation'
import { EnergyRentalProvider } from 'components/EnergyRental/contexts/EnergyRentalContext'
import { useEnergyRentalEnhanced } from 'hooks/useEnergyRental'
import withForm from 'hoc/withForm'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { setShowModal } from 'slices/ui'
import useStartBehavior from 'hooks/useStartBehavior'
import { useDispatch } from 'react-redux'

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
  const { startEnergyRentalConfirm } = useStartBehavior()
  const dispatch = useDispatch()
  const rentalData = useEnergyRentalEnhanced(values, { setFieldValue })
  const { t } = useTranslation()
  const [addressStatus, setAddressStatus] = React.useState({
    active_address: [],
    inactive_address: [],
    invalid_address: []
  })

  const handleSubmit = () => {
    // 检查是否有地址输入
    if (!values.address && !values.batch_address) {
      Toast.fail('请输入激活地址', 3)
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

    startEnergyRentalConfirm({
      callback: () => {
        dispatch(
          setShowModal({
            type: 'EnergyRentalConfirm',
            extra: {
              title: '购买信息确认',
              styles: {
                overflow: 'auto',
                maxHeight: '600px'
              },
              type: 'activation', // 修改为 activation 类型
              confirmData: rentalData.confirmPageData
            }
          })
        )
      }
    })
  }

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
          <ReceivingAddress
            errors={errors}
            touched={touched}
            onAddressStatusChange={setAddressStatus}
          />
          <StartFlex>
            <Text color="#FF3636" fontSize="12px">
              {t(
                '注意：地址激活后才能接收能量，新地址首次使用需要激活，每个地址只需激活一次'
              )}
            </Text>
          </StartFlex>
          <OrderInformation />
        </ColumnFlex>
        <ColumnFlex width="40%" style={{ gap: '5px' }}>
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
}

const WrappedForm = ({ errors, touched, setFieldValue, values, isActived }) => {
  return useMemo(() => {
    return (
      <EnergyRentalProvider values={values} type="activation">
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
      batch_address: ''
    }
  })(WrappedForm)
  return (
    <Layout>
      <FormComponent />
    </Layout>
  )
}
export default EnvelopeForm
