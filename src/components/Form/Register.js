/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React, { useState } from 'react'
import { Form, withFormik } from 'formik'
import { RegisterSchema, PhoneRegisterSchema, phone } from 'schema/register'
import { register } from 'slices/register'

import { Username, Password, Code, Phone } from './Field'
import { Inline, Stack } from './Layout'
import Space from '../Space'
import { LoadingButton as Button, CounterButton } from '../Button'
import { connect } from 'react-redux'

/**
 * 快速注册表单
 * @param isSubmitting
 * @param handleSubmit
 * @param labelProps
 * @param loading
 * @param errors
 * @param exception
 * @returns {*}
 * @constructor
 */
export const Register = ({
  isSubmitting,
  handleSubmit,
  labelProps = { width: 50 },
  loading = false,
  errors = {},
  error: exception // remote exception
}) => (
  <Form onSubmit={handleSubmit}>
    <Inline>
      <Space mx={1}>
        <Username error={errors.username} labelProps={labelProps} />
        <Password error={errors.password} labelProps={labelProps} />
        <Phone error={errors.phone} labelProps={labelProps} />
        <Button loading={loading} disabled={isSubmitting} type={'submit'}>
          立即注册
        </Button>
      </Space>
    </Inline>
  </Form>
)

/**
 * 手机号码注册表单
 * @param isSubmitting
 * @param handleSubmit
 * @param labelProps
 * @param loading
 * @param errors
 * @param values
 * @param props
 * @returns {*}
 * @constructor
 */
export const PhoneRegister = ({
  isSubmitting,
  handleSubmit,
  labelProps = { width: 52 },
  loading = false,
  errors = {},
  values,
  ...props
}) => {
  // 显示倒计时状态标记
  const [counter, setCounter] = useState(false)

  // 校验是否能发送验证码
  const handleSendCode = () => {
    phone
      .validateUserPhone()
      .validate(values.username)
      .then(value => {
        props
          .sendCode(value)
          .then(() => {
            setCounter(true)
          })
          .catch(console.warn)
      })
      .catch(console.warn)
  }

  const codeDisabled = !values.username || errors.username
  return (
    <Form onSubmit={handleSubmit}>
      <Stack>
        <Space my={1}>
          <Username error={errors.username} labelProps={labelProps} />
          <Code error={errors.code} labelProps={labelProps}>
            {counter ? (
              <CounterButton
                handleDone={() => {
                  setCounter(false)
                }}
              />
            ) : (
              <Button disabled={codeDisabled} onClick={handleSendCode}>
                发送验证码
              </Button>
            )}
          </Code>
          <Button loading={loading} disabled={isSubmitting} type={'submit'}>
            登陆
          </Button>
        </Space>
      </Stack>
    </Form>
  )
}

const mapStateToProps = ({ register }) => ({
  loading: register.loading,
  error: register.error
})

const mapDispatchToProps = dispatch => ({
  register: values => dispatch(register(values)),
  dispatch: dispatch
})

/**
 * 注册高阶组件
 * @param initialValues
 * @param validationSchema
 * @param next
 * @param onReady
 * @param onSuccess
 * @param onError
 * @returns {function(*=)}
 */
export const withRegisterForm = ({
  initialValues,
  validationSchema,
  next,
  onReady,
  onSuccess,
  onError
}) => WrappedForm => {
  const FormComponent = withFormik({
    mapPropsToValues: () => initialValues,
    validateOnChange: true,
    validationSchema,
    handleSubmit: (
      values,
      { setFieldError, setFieldValue, setSubmitting, props }
    ) => {
      onReady && onReady({ props, values })
      const params = { ...values }
      if (params.password !== params.password1) {
        setFieldError('password1', '两次密码不一致')
        setSubmitting(false)
        return
      }
      delete params.password1
      if (!params.email) {
        delete params.email
      }
      if (!params.agent_code) {
        delete params.agent_code
      }
      if (!params.line) {
        delete params.line
      }
      props[next](params)
        .then(({ data }) => {
          onSuccess && onSuccess({ data, props, values })
        })
        .catch(error => {
          const msg = error ? error.message : '用户名不合法'
          if (msg.includes('钱包地址')) {
            setFieldError('address', msg)
          } else if (msg.includes('此地址已经存在')) {
            setFieldError('address', msg)
          } else if (msg.includes('用户名已经存在')) {
            setFieldError('username', msg)
          } else {
            setFieldError('address', msg)
          }
          onError && onError({ error, props, values: params, setFieldValue })
        })
        .finally(() => setSubmitting(false))
    }
  })(WrappedForm)
  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}

/**
 * 账户注册表单
 */
export const RegisterForm = withRegisterForm({
  initialValues: { username: '', password: '', phone: '' },
  validationSchema: RegisterSchema,
  next: 'register',
  onSuccess: ({ props }) => {
    props.showModal('memo')
  }
})(Register)

/**
 * 手机注册账户表单
 */
export const PhoneRegisterForm = withRegisterForm({
  initialValues: { username: '', code: '' },
  validationSchema: PhoneRegisterSchema,
  next: 'phoneRegister',
  onSuccess: () => {
    alert('注册成功')
  }
})(PhoneRegister)
