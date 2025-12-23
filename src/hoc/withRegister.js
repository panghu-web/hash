/*
 * Copyright (c) 2025.
 * Author: ph
 * Team: front engineer
 * License: private
 *
 */

import React, { useMemo } from 'react'
import { withFormik } from 'formik'
import { connect } from 'react-redux'
import PropTypes from 'prop-types'
import { clearError } from 'slices/register'
import { emailRegister, phoneRegister, register } from 'slices/register'

const mapStateToProps = ({ register }) => ({
  loading: register.loading,
  error: register.error
})

const mapDispatchToProps = dispatch => ({
  clearError: () => dispatch(clearError()),
  account: values => dispatch(register(values)),
  phone: values => dispatch(phoneRegister(values)),
  email: values => dispatch(emailRegister(values)),
  saveInfo: values =>
    window.sessionStorage.setItem('ap', JSON.stringify(values)),
  clearInfo: () => window.sessionStorage.removeItem('ap'),
  dispatch
})

/**
 * 注册高阶组件
 * @param WrappedForm 注册表单组件, 按框架约定编写
 * @param onReady
 * @param onError
 * @param onSuccess
 */
export const withRegister = configOrFn => WrappedForm => {
  const ConnectedForm = connect(mapStateToProps, mapDispatchToProps)(
    props => {
      const config =
        typeof configOrFn === 'function' ? configOrFn(props) : configOrFn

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
        return withFormik({
          mapPropsToValues: () => initialValues,
          validationSchema: validationSchema,
          handleSubmit: (values, { setFieldError, setSubmitting, props }) => {
            props.clearError()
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
            if (beforeSubmitPromise) {
              beforeSubmitPromise().then((res = {}) => {
                props[next]({...params, ...res})
                .then(({ data }) => {
                  onSuccess && onSuccess({ data, props, values })
                  data.is_temp_pwd_user
                    ? props.saveInfo(params)
                    : props.clearInfo()
                })
                .catch(error => {
                  const message = error?.message || '注册异常'
                  if (
                    ![40034, 40045, 40060, 40061, 40064].includes(error?.code)
                  ) {
                    setFieldError('username', message)
                  }
                  error && onError && onError({ props, error, values })
                })
                .finally(() => setSubmitting(false))
              }).catch(() => {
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
                const message = error?.message || '注册异常'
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
      }, [validationSchema, initialValues, onReady, beforeSubmitPromise, next, onSuccess, onError])

      return <FormComponent {...props} />
    },
    (prevProps, nextProps) => {
      // 只有在这些值变化时才重新渲染
      return (
        prevProps.loading === nextProps.loading &&
        prevProps.error === nextProps.error
      )
    }
  )

  return ConnectedForm
}

withRegister.propTypes = {
  WrappedForm: PropTypes.node.isRequired,
  onReady: PropTypes.func,
  onSuccess: PropTypes.func,
  onError: PropTypes.func
}

export default withRegister
