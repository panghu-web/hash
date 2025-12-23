/**
 * 绑定手机表单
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
import { sendCodeByPcForFundPassword, resetWithdrawPassword } from 'slices/user'
import withCounter from 'hoc/withCounter'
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

const Like = styled.button`
  background: #edcc5e;
  color: #3e1401;
  text-align: center;
  width: 35%;
  height: 35px;
  line-height: 35px;
  position: absolute;
  bottom: 5px;
  right: 0;
  font-size: 12px;
  border-radius: 3px;
  border: none;
`

/**
 * 绑定高阶组件
 */
const mapStateToProps = ({ user }) => ({
  ...user
})

const mapDispatchToProps = dispatch => ({
  sendCodeByPcForFundPassword: values =>
    dispatch(sendCodeByPcForFundPassword(values)),
  resetWithdrawPassword: values => dispatch(resetWithdrawPassword(values))
})

export const withCheckWithdrawCode = ({
  validationSchema,
  next = 'resetWithdrawPassword',
  onReady,
  onSuccess,
  onError,
  ...props
}) => WrappedForm => {
  const FormComponent = withFormik({
    enableReinitialize: true, // 重新初始化表单
    mapPropsToValues: ({ ...props }) => ({
      username_or_phone_or_email_or_account: '',
      token: '',
      password: '',
      confirm_password: ''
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
          setFieldError('username_or_phone_or_email_or_account', message)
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
export const CheckWithdrawCodeField = ({
  values,
  setFieldTouched,
  setFieldError,
  ...props
}) => {
  const [counter, setCounter] = useState(false)
  const handleSendCode = () => {
    setFieldTouched('username_or_phone_or_email_or_account', true)
    phone
      .validate(values.username_or_phone_or_email_or_account)
      .then(value => {
        props
          .sendCodeByPcForFundPassword({
            type: '2',
            username_or_phone_or_email_or_account: value
          })
          .then(() => {
            setCounter(true)
          })
          .catch(data => {
            setFieldError(
              'username_or_phone_or_email_or_account',
              String(data.message)
            )
          })
      })
      .catch(() => {
        setFieldError('username_or_phone_or_email_or_account', '错误的手机')
      })
  }
  return (
    <div>
      <InputBox>
        <InputLabel label="手机号码" />
        <Field
          value={values.username_or_phone_or_email_or_account}
          name={'username_or_phone_or_email_or_account'}
          placeholder={'请输入您绑定的手机号码'}
          component={TextField}
        />
      </InputBox>
      <ErrorMessage
        name={'username_or_phone_or_email_or_account'}
        component={ErrorText}
      />
      <InputBox>
        <InputLabel label="验证码" />
        <Field
          value={values.token}
          name={'token'}
          placeholder={'请输入验证码'}
          component={TextField}
          style={{ width: '60%' }}
        />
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
      </InputBox>
      <ErrorMessage name={'token'} component={ErrorText} />
      <InputBox>
        <InputLabel label="新密码" />
        <Field
          value={values.password}
          name={'password'}
          placeholder={'请输入新的登录密码，不少于6位'}
          component={TextField}
          type={'password'}
        />
      </InputBox>
      <ErrorMessage name={'password'} component={ErrorText} />
      <InputBox>
        <InputLabel label="新密码确认" />
        <Field
          value={values.confirm_password}
          name={'confirm_password'}
          placeholder={'请再次确认新的登录密码'}
          component={TextField}
          type={'password'}
        />
      </InputBox>
      <ErrorMessage name={'confirm_password'} component={ErrorText} />
    </div>
  )
}
