/**
 * 绑定重置密码表单
 */

import React, { useState } from 'react'
import styled from 'styled-components'
import withField from 'hoc/withField'
import { Field, withFormik, ErrorMessage } from 'formik'
import { TextInput as Input } from '../Input'
import { AroundFlex } from '../Flex'
import { InputLabel } from '../Text'
import { connect } from 'react-redux'
import { ErrorText } from '../Input'
import { sendCode } from 'slices/user'
import { phone } from 'schema'

const InputBox = styled(AroundFlex)`
  height: 70px;
  align-items: flex-start;
  flex-direction: column;
  margin: 5px 0;
  position: relative;
`
const TextInput = styled(Input)`
  ::-webkit-input-placeholder {
    color: rgb(228, 228, 228);
  }
  padding-left: 0px;
`
const TextField = withField(TextInput)

/**
 * 绑定高阶组件
 */
const mapStateToProps = ({ user }) => ({
  ...user
})

const mapDispatchToProps = dispatch => ({
  sendCode: values => dispatch(sendCode(values)) //发送验证码
})

export const withCheckCode = ({
  initialValues,
  validationSchema,
  next = 'sendCode',
  onReady,
  onSuccess,
  onError,
  ...props
}) => WrappedForm => {
  const FormComponent = withFormik({
    enableReinitialize: true, // 重新初始化表单
    mapPropsToValues: ({ ...props }) => ({
      ...initialValues,
      phone: ''
    }),
    validateOnChange: false,
    validationSchema,
    handleSubmit: (values, { setFieldError, setSubmitting, props }) => {
      onReady && onReady({ props, values })
      props[next](values)
        .then(data => {
          onSuccess({ data, ...props })
        })
        .catch(error => {
          const { message } = error
          onError(message)
          setFieldError('phone', message)
        })
        .finally(() => setSubmitting(false))
    }
  })(WrappedForm)
  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}

/**
 * 绑定密码验证表单
 */

export const CheckPasswordField = () => {
  return (
    <div>
      <InputBox>
        <InputLabel label="新密码" />
        <Field
          name={'pass'}
          placeholder={'请输入新的登录密码，不少于6位'}
          component={TextField}
        />
      </InputBox>
      <ErrorMessage name={'phone'} component={ErrorText} />
      <InputBox>
        <InputLabel label="验证码" />
        <Field
          name={'code'}
          placeholder={'请输入验证码'}
          component={TextField}
        />
      </InputBox>
      <ErrorMessage name={'code'} component={ErrorText} />
    </div>
  )
}
