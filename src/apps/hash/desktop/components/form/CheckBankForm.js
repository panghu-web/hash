/**
 * 绑定银行表单
 */

import React from 'react'
import styled from 'styled-components'
import { withFormik } from 'formik'
import { BoxInput } from '../Input'
import Flex from 'components/Flex'
import { connect } from 'react-redux'

import { resetPassword, setResetPassword } from 'slices/user'

export const InputView = styled(Flex)`
  margin: 20px 0;
  justify-content: space-between;
`

/**
 * 绑定高阶组件
 */
const mapStateToProps = ({ user }) => ({
  ...user
})

const mapDispatchToProps = dispatch => ({
  resetPassword: values => dispatch(resetPassword(values)),
  setResetPassword: values => dispatch(setResetPassword(values))
})

export const withCheckBank = ({
  initialValues,
  validationSchema,
  next = 'resetPassword',
  onReady,
  onSuccess,
  onError,
  ...props
}) => WrappedForm => {
  const FormComponent = withFormik({
    enableReinitialize: true, // 重新初始化表单
    mapPropsToValues: ({ ...props }) => ({
      ...initialValues,
      card: '',
      name: ''
    }),
    validateOnChange: false,
    validationSchema,
    handleSubmit: (values, { setFieldError, setSubmitting, props }) => {
      onReady && onReady({ props, values })
      props[next](values)
        .then(data => {
          onSuccess({ data, ...props })
          props.setResetPassword(values)
        })
        .catch(error => {
          const { message } = error
          onError(message)
          setFieldError('card', message)
        })
        .finally(() => setSubmitting(false))
    }
  })(WrappedForm)
  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}

/**
 * 绑定银行卡验证表单
 */

export const CheckBankField = () => {
  return (
    <div>
      <InputView>
        <BoxInput name="card" placeholder="银行卡号" />
      </InputView>
      <InputView>
        <BoxInput name="name" placeholder="持卡人姓名" />
      </InputView>
    </div>
  )
}
