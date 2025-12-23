/**
 * 绑定邮箱表单
 */

import React, { useState } from 'react'
import styled from 'styled-components'
import { withFormik } from 'formik'
import { BoxInput } from '../Input'
import Button from '../Button'
import Flex from 'components/Flex'
import { BetweenFlex } from '../Flex'
import { connect } from 'react-redux'
import { sendCode, setResetPassword, resetPassword } from 'slices/user'
import withCounter from 'hoc/withCounter'
import { email } from 'schema'

export const InputView = styled(Flex)`
  margin: 20px 0;
  justify-content: space-between;
`
const Like = styled(Button)`
  color: #fff;
  background-color: rgb(155, 141, 107);
  border: none;
  font-size: 12px;
  border-radius: 3px;
  padding: 0 20px;
  flex-shrink: 0;
  height: 48px;
  margin-left: 10px;
  align-self: flex-end;
  width: auto;
`

/**
 * 绑定邮箱高阶组件
 */
const mapStateToProps = ({ user }) => ({
  ...user
})

const mapDispatchToProps = dispatch => ({
  sendCode: values => dispatch(sendCode(values)),
  setResetPassword: values => dispatch(setResetPassword(values)),
  resetPassword: values => dispatch(resetPassword(values))
})

export const withCheckEmail = ({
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
      email: ''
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
          setFieldError('email', message)
        })
        .finally(() => setSubmitting(false))
    }
  })(WrappedForm)
  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}

/**
 * 绑定邮箱表单
 */
const A = props => <Like>{props.children + '秒后重新发送'}</Like>
const B = withCounter(A)
export const CheckEmailField = ({
  values,
  setFieldTouched,
  setFieldError,
  ...props
}) => {
  const [counter, setCounter] = useState(false)
  const [text, setText] = useState('发送验证码')
  const handleSendCode = () => {
    setFieldTouched('email', true)
    email
      .validate(values.email)
      .then(value => {
        props
          .sendCode({ type: 'email', email: value })
          .then(() => {
            setCounter(true)
            setText('重新获取')
          })
          .catch(data => {
            setFieldError('email', String(data.message))
          })
      })
      .catch(() => {
        setFieldError('email', '错误的邮箱')
      })
  }
  return (
    <div>
      <InputView>
        <BoxInput name={'email'} placeholder="邮箱地址" />
      </InputView>
      <InputView>
        <BetweenFlex>
          <BoxInput name={'code'} placeholder="验证码" />
          {counter ? (
            <B
              handleDone={() => {
                setCounter(false)
              }}
            />
          ) : (
            <Like
              type={'button'}
              onClick={() => {
                handleSendCode()
              }}
            >
              {text}
            </Like>
          )}
        </BetweenFlex>
      </InputView>
    </div>
  )
}
