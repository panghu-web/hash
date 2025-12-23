import React, { useMemo, useEffect } from 'react'
import styled from 'styled-components'
import { ColumnFlex, Text } from 'components/El'
import { Form } from 'formik'
import CurrencyChoose from '../components/CurrencyChoose'
import { FormFooter } from '../components/FormFooter'
import MonitoringAddress from '../components/MonitoringAddress'
import OrderInformation from '../components/OrderInformation'
import { EnergyRentalProvider } from '../contexts/EnergyRentalContext'
import { useEnergyRentalEnhanced } from '../../../hooks/useEnergyRental'
import withForm from 'hoc/withForm'
import { Toast } from 'antd-mobile'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import * as Yup from 'yup'
import AutoTransfer from '../components/AutoTransfer'
import { address } from 'schema'
import useStartBehavior from 'hooks/useStartBehavior'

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

  const { smartAddress: smartAddressData } =
    useSelector(state => state.energy) || {}
  const { op_type = 0 } = values
  const smartAddress =
    op_type === 0 ? smartAddressData.single : smartAddressData.multiple

  // 传递smartAddress给hook
  const rentalData = useEnergyRentalEnhanced(
    { ...values, smartAddress },
    { setFieldValue }
  )

  useEffect(() => {
    if (op_type === 0) {
      smartAddress.forEach((item, index) => {
        setFieldValue(`address.${index}.value`, item.address)
        setFieldValue(`address.${index}.active`, item.active)
        setFieldValue(`address.${index}.isSaved`, true)
      })
    }
  }, [setFieldValue, smartAddress, op_type])

  const handleSubmit = () => {
    startEnergyRentalConfirm({
      callback: () => {
        // 地址验证通过，导航到确认页面
        navigate('/energy_rental_confirm', {
          state: {
            confirmData: {
              ...rentalData.confirmPageData,
              op_type,
              addresses:
                op_type === 0
                  ? values.address
                      ?.filter(addr => addr?.active)
                      ?.map(addr => addr.value)
                  : values.batch_address
                      ?.split('\n')
                      .filter(addr => addr.trim())
            },
            type: 'intelligent' // 智能购买类型
          }
        })
      }
    })
  }

  return (
    <Form style={{ width: '100%', height: '100%' }}>
      <ColumnFlex
        style={{
          gap: '15px'
        }}
      >
        {/* 智能购买表单 */}
        <ColumnFlex style={{ gap: '5px' }}>
          <MonitoringAddress
            errors={errors}
            touched={touched}
            setFieldValue={setFieldValue}
            smartAddress={smartAddress}
          />

          <AutoTransfer errors={errors} touched={touched} />
          <OrderInformation />
          <CurrencyChoose
            setFieldValue={setFieldValue}
            onCurrencyChange={currency => {
              console.log('Selected currency:', currency)
            }}
          />
        </ColumnFlex>
      </ColumnFlex>
      <FormFooter isActived={true} onSubmit={handleSubmit} />
    </Form>
  )
}

const WrappedForm = ({ errors, touched, setFieldValue, values, isActived }) => {
  return useMemo(() => {
    return (
      <EnergyRentalProvider values={values} type="intelligent">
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
      address: [], // 单个地址数组
      batch_address: '', // 批量地址文本
      op_type: 0 // 添加op_type初始值
    },
    validationSchema: Yup.object().when('op_type', (op_type, schema) => {
      if (op_type === 0) {
        return schema.shape({
          time: Yup.number().required('请输入购买时间'),
          pens: Yup.number().required('请输入购买笔数'),
          currency: Yup.string().required('请选择币种'),
          address: Yup.array().of(
            Yup.object().shape({
              value: Yup.string().when('value', (value, schema) => {
                return value ? address : Yup.string()
              })
            })
          )
        })
      } else {
        return schema.shape({
          time: Yup.number().required('请输入购买时间'),
          pens: Yup.number().required('请输入购买笔数'),
          currency: Yup.string().required('请选择币种'),
          batch_address: Yup.string().required('请填写批量地址')
        })
      }
    }),
    next: 'buyEnergySmart',
    onSuccess: ({ props }) => {
      Toast.success('智能购买设置成功')
    }
  })(WrappedForm)
  return (
    <Layout>
      <FormComponent />
    </Layout>
  )
}

export default EnvelopeForm
