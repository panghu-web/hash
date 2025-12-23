/**
 * 绑定手机表单
 */

import React, { useState } from 'react'
import styled from 'styled-components'
import { withFormik } from 'formik'
import { BoxInput } from '../Input'
import Flex from 'components/Flex'
import { BetweenFlex } from '../Flex'
import { connect } from 'react-redux'
import { setResetPassword, sendCode, resetPassword } from 'slices/user'
import withCounter from 'hoc/withCounter'
import { phone } from 'schema'

export const InputView = styled(Flex)`
  margin: 20px 0;
  justify-content: space-between;
`

const Like = styled.button`
  color: #fff;
  background-color: rgb(155, 141, 107);
  width: auto;
  border: none;
  font-size: 12px;
  border-radius: 3px;
  padding: 0 20px;
  flex-shrink: 0;
  height: 48px;
  margin-left: 10px;
  align-self: flex-end;
`

/**
 * 绑定高阶组件
 */
const mapStateToProps = ({ user }) => ({
  ...user
})

const mapDispatchToProps = dispatch => ({
  setResetPassword: values => dispatch(setResetPassword(values)),
  sendCode: values => dispatch(sendCode(values)),
  resetPassword: values => dispatch(resetPassword(values))
})

export const withCheckCode = ({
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
      phone: ''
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
          setFieldError('phone', message)
        })
        .finally(() => setSubmitting(false))
    }
  })(WrappedForm)
  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}

/**
 * 绑定短信验证表单
 */

const A = props => <Like>{props.children + '秒后重新发送'}</Like>
const B = withCounter(A, {})
export const CheckCodeField = ({
  values,
  setFieldTouched,
  setFieldError,
  ...props
}) => {
  const [counter, setCounter] = useState(false)
  const handleSendCode = () => {
    setFieldTouched('phone', true)
    phone
      .validate(values.phone)
      .then(value => {
        props
          .sendCode({ type: 'phone', phone: value })
          .then(() => {
            setCounter(true)
          })
          .catch(data => {
            setFieldError('phone', String(data.message))
          })
      })
      .catch(() => {
        setFieldError('phone', '错误的手机')
      })
  }
  return (
    <div>
      <InputView>
        <BoxInput name={'phone'} placeholder="手机号码" />
      </InputView>
      <InputView>
        <BetweenFlex>
          <BoxInput name={'code'} placeholder="验证码" />

          {counter ? (
            <B
              disabled={true}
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
              发送验证码
            </Like>
          )}
        </BetweenFlex>
      </InputView>
    </div>
  )
}
