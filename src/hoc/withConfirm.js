/*
 * Copyright (c) 2025.
 * Author: ph
 * Team: front engineer
 * License: private
 *
 */

/**
 * @description 确认登录高阶组件
 * @param {}
 * @returns {}
 */
import React from 'react'
import { withFormik } from 'formik'
import { connect } from 'react-redux'
import PropTypes from 'prop-types'
import { clearError, login } from 'slices/login'

const mapStateToProps = ({ login }) => ({
  loading: login.loading,
  error: login.error
})

const mapDispatchToProps = dispatch => ({
  clearError: () => dispatch(clearError()),
  phone: values => dispatch(login(values)), // 账号验证
  email: values => dispatch(login(values)), // 账号验证
  saveInfo: values =>
    window.sessionStorage.setItem('ap', JSON.stringify(values)),
  clearInfo: () => window.sessionStorage.removeItem('ap'),
  dispatch: dispatch
})

/**
 * 验证高阶组件
 * @param WrappedForm 验证表单组件, 按框架约定编写
 * @param onReady
 * @param onError
 * @param onSuccess
 */
export const withConfirm = configOrFn => WrappedForm => {
  const ConnectedForm = connect(
    mapStateToProps,
    mapDispatchToProps
  )(props => {
    const config =
      typeof configOrFn === 'function' ? configOrFn(props) : configOrFn

    const {
      initialValues,
      validationSchema,
      next = 'account',
      onReady,
      onError,
      onSuccess
    } = config

    const FormComponent = withFormik({
      mapPropsToValues: () => initialValues,
      validationSchema: validationSchema,
      handleSubmit: (values, { setFieldError, setSubmitting, props }) => {
        const checked = JSON.parse(localStorage.getItem('c'))
        const info = {
          username: values.username,
          password: window.btoa(values.password)
        }
        if (checked && checked.checked) {
          localStorage.setItem('info', JSON.stringify(info))
        }

        props.clearError()
        onReady && onReady({ props, values })
        const params = { ...values }
        props[next](params)
          .then(({ data }) => {
            onSuccess && onSuccess({ data, props, values })
            data.is_temp_pwd_user ? props.saveInfo(params) : props.clearInfo()
          })
          .catch(error => {
            const message = error ? error.message : '用户名或密码错误'
            if (![40034, 40045, 40060, 40061, 40064].includes(error?.code)) {
              setFieldError('username', message)
            }
            error && onError && onError({ props, error, values })
          })
          .finally(() => setSubmitting(false))
      }
    })(WrappedForm)
    return <FormComponent {...props} />
  })

  return ConnectedForm
}

withConfirm.propTypes = {
  WrappedForm: PropTypes.node.isRequired,
  onReady: PropTypes.func,
  onSuccess: PropTypes.func,
  onError: PropTypes.func
}

export default withConfirm
