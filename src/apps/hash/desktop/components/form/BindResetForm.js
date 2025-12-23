/**
 * 绑定重置密码
 */

import React from 'react'
import styled from 'styled-components'
import withField from 'hoc/withField'
import { Field, withFormik, ErrorMessage } from 'formik'
import { TextInput as Input } from '../Input'
import { AroundFlex } from '../Flex'
import { InputLabel } from '../Text'
import { connect } from 'react-redux'
import { resetPassword } from 'slices/user'
import { ErrorText } from '../Input'

const InputBox = styled(AroundFlex)`
  height: 70px;
  align-items: flex-start;
  flex-direction: column;
  margin: 5px 0;
`
const TextInput = styled(Input)`
  ::-webkit-input-placeholder {
    color: rgb(228, 228, 228);
  }
  padding-left: 0px;
`
const TextField = withField(TextInput)

/**
 * 绑定确定验证高阶组件
 */

const mapStateToProps = ({ user }) => ({
  ...user
})

const mapDispatchToProps = dispatch => ({
  resetPassword: values => dispatch(resetPassword(values)) //绑定密码
})

export const withResetConfirm = ({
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
      type: props.snapObj && props.snapObj.type,
      email: props.snapObj && props.snapObj.email,
      code: props.snapObj && props.snapObj.code,
      phone: props.snapObj && props.snapObj.phone,
      card: props.snapObj && props.snapObj.card,
      name: props.snapObj && props.snapObj.name,
      pass1: '',
      pass2: ''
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
          setFieldError('pass1', message)
        })
        .finally(() => setSubmitting(false))
    }
  })(WrappedForm)
  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}

/**
 * 绑定密码表单
 */
export const BindResetConfirmField = () => (
  <div>
    <InputBox>
      <InputLabel label="新密码" />
      <Field
        name={'pass1'}
        placeholder={'请输入新的登录密码，不少于6位'}
        component={TextField}
        type={'password'}
      />
    </InputBox>
    <ErrorMessage name={'pass1'} component={ErrorText} />
    <InputBox>
      <InputLabel label="新密码确认" />
      <Field
        name={'pass2'}
        placeholder={'请再次确认新的登录密码'}
        component={TextField}
        type={'password'}
      />
    </InputBox>
    <ErrorMessage name={'pass2'} component={ErrorText} />
  </div>
)
