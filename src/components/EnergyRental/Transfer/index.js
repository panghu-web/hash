import React, { useMemo } from 'react'
import styled from 'styled-components'
import { ColumnFlex, Text } from 'components/El'
import { Form } from 'formik'
import { FormFooter } from '../components/FormFooter'
import TransfersNumber from '../components/TransfersNumber'
import OrderInformation from '../components/OrderInformation'
import { EnergyRentalProvider } from '../contexts/EnergyRentalContext'
import withForm from 'hoc/withForm'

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
  return (
    <Form style={{ width: '100%', height: '100%' }}>
      <ColumnFlex
        style={{
          gap: '15px'
        }}
      >
        {/* 智能购买表单 */}
        <ColumnFlex style={{ gap: '5px' }}>
          <TransfersNumber
            errors={errors}
            touched={touched}
            setFieldValue={setFieldValue}
          />

          <OrderInformation />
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
