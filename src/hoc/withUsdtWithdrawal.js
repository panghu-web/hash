/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import { usdtWithdrawal } from 'slices/withdrawal'
import { withFormik } from 'formik'
import { connect } from 'react-redux'
import { dayjsWithTZ } from 'utils/timezone'
/**
 * 提款下单高阶组件
 */

const mapStateToProps = ({ withdrawal: { error, loading }, wallet, site }) => ({
  loading,
  error
})

const mapDispatchToProps = dispatch => ({
  usdtWithdrawal: values => dispatch(usdtWithdrawal(values)), //申请提款
  dispatch: dispatch
})

/**
 * 提款下单高阶组件
 * @param initialValues
 * @param validationSchema
 * @param next
 * @param onReady
 * @param onSuccess
 * @param onError
 * @returns {function(*=)}
 */
const withWithdrawal = ({
  initialValues,
  validationSchema,
  next = 'usdtWithdrawal',
  onReady,
  onSuccess,
  onError
}) => WrappedForm => {
  const FormComponent = withFormik({
    mapPropsToValues: () => initialValues,
    validateOnChange: false,
    validationSchema,
    handleSubmit: (values, { setFieldError, setSubmitting, props }) => {
      onReady && onReady({ props, values })

      // 跨日时间段实行拒款
      if (dayjsWithTZ().hour() === 23 && dayjsWithTZ().minute() >= 50) {
        const type = 'onCloseTime'
        onError && onError({ type, props })
        setTimeout(() => {
          setSubmitting(false)
        }, 5000)
        return
      }
      props[next](values)
        .then(data => {
          props.onSuccess && props.onSuccess()
          onSuccess && onSuccess({ props, data })
        })
        .catch(error => {
          const { message } = error
          setFieldError('amount', message)
          error && onError && onError({ error, props })
        })
        .finally(() => setSubmitting(false))
    }
  })(WrappedForm)
  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}

export default withWithdrawal
