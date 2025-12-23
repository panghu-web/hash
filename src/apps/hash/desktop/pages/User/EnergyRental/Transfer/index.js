import React, { useMemo } from 'react'
import styled from 'styled-components'
import { BetweenFlex, ColumnFlex, StartFlex, Text } from 'components/El'
import { Form } from 'formik'
import { FormFooter } from '../components/FormFooter'
import TransfersNumber from '../components/TransfersNumber'
import OrderInformation from '../components/OrderInformation'
import { EnergyRentalProvider } from 'components/EnergyRental/contexts/EnergyRentalContext'
import withForm from 'hoc/withForm'
import { useTranslation } from 'react-i18next'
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
  // 使用动态价格计算hook

  const { t } = useTranslation()
  return (
    <Form style={{ width: '100%', height: '100%' }}>
      <BetweenFlex
        style={{
          gap: '15px',
          flex: 1,
          alignItems: 'flex-start'
        }}
      >
        {/* 智能购买表单 */}
        <ColumnFlex width="60%" style={{ gap: '5px' }}>
          <TransfersNumber
            errors={errors}
            touched={touched}
            setFieldValue={setFieldValue}
          />
          <StartFlex
            style={{
              flexDirection: 'column',
              gap: '5px',
              alignItems: 'flex-start'
            }}
          >
            <Text color="#FF3636" fontSize="12px">
              {t('注意：')}
            </Text>
            <Text color="#FF3636" fontSize="12px">
              {t(
                '1、转账目标地址无USDT, 需要2笔能量。接收到能量后，请在1小时内使用！'
              )}
            </Text>
            <Text color="#FF3636" fontSize="12px">
              {t('2、请确认接收能量的地址已经被激活，否则不能接收能量。')}
            </Text>
          </StartFlex>
        </ColumnFlex>
        <ColumnFlex width="40%" style={{ gap: '5px' }}>
          <OrderInformation />
          <FormFooter />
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

const EnvelopeForm = () => {
  const FormComponent = withForm({
    initialValues: {
      time: 60,
      pens: 1,
      address: '',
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
