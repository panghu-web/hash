/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */
import React, { useMemo } from 'react'
import { connect, useSelector } from 'react-redux'
import PropTypes from 'prop-types'
import { clearError, login } from 'slices/login'
import withForm from './withForm'

const mapStateToProps = ({ login }) => ({
  loading: login.loading,
  error: login.error
})

const mapDispatchToProps = dispatch => ({
  clearError: () => dispatch(clearError()),
  account: values => dispatch(login(values)), // 账号登陆
  confirm: values => dispatch(login(values)), // 验证登陆
  login: values => dispatch(login(values)), // 登录
  saveInfo: values =>
    window.sessionStorage.setItem('ap', JSON.stringify(values)),
  clearInfo: () => window.sessionStorage.removeItem('ap'),
  dispatch: dispatch
})

/**
 * 登陆高阶组件
 * @param WrappedForm 登陆表单组件, 按框架约定编写
 * @param onReady
 * @param onError
 * @param onSuccess
 */
export const withLogin = configOrFn => WrappedForm => {
  const ConnectedForm = connect(
    mapStateToProps,
    mapDispatchToProps
  )(props => {
    const config =
      typeof configOrFn === 'function' ? configOrFn(props) : configOrFn

    const { loading } = useSelector(state => state.login)
    const {
      initialValues,
      validationSchema,
      next = 'account',
      onReady,
      onError,
      onSuccess,
      beforeSubmitPromise
    } = config

    const FormComponent = useMemo(() => {
      return withForm({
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
          if (beforeSubmitPromise) {
            beforeSubmitPromise()
              .then((res = {}) => {
                props[next]({ ...params, ...res })
                  .then(({ data }) => {
                    onSuccess && onSuccess({ data, props, values })
                    data.is_temp_pwd_user
                      ? props.saveInfo(params)
                      : props.clearInfo()
                  })
                  .catch(error => {
                    const message = error ? error.message : '用户名或密码错误'
                    if (
                      ![40034, 40045, 40060, 40061, 40064].includes(error?.code)
                    ) {
                      setFieldError('username', message)
                    }
                    error && onError && onError({ props, error, values })
                  })
                  .finally(() => setSubmitting(false))
              })
              .catch(e => {
                // 验证码失败时也要重置提交状态
                setSubmitting(false)
              })
          } else {
            props[next](params)
              .then(({ data }) => {
                onSuccess && onSuccess({ data, props, values })
                data.is_temp_pwd_user
                  ? props.saveInfo(params)
                  : props.clearInfo()
              })
              .catch(error => {
                const message = error ? error.message : '用户名或密码错误'
                if (
                  ![40034, 40045, 40060, 40061, 40064].includes(error?.code)
                ) {
                  setFieldError('username', message)
                }
                error && onError && onError({ props, error, values })
              })
              .finally(() => setSubmitting(false))
          }
        }
      })(WrappedForm)
    }, [
      validationSchema,
      initialValues,
      onReady,
      beforeSubmitPromise,
      next,
      onSuccess,
      onError
    ])

    return <FormComponent {...props} loading={loading} />
  })

  return ConnectedForm
}

withLogin.propTypes = {
  WrappedForm: PropTypes.node.isRequired,
  onReady: PropTypes.func,
  onSuccess: PropTypes.func,
  onError: PropTypes.func
}

export default withLogin
