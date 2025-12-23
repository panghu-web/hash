import { connect } from 'react-redux'
import { withFormik } from 'formik'

const mapStateToProps = (store, ownProps) => ({
  ...ownProps,
  store
})

const mapDispatchToProps = (dispatch, ownProps) => ({
  ...ownProps,
  dispatch
})

const withSecurityForm =
  ({
    initialValues,
    validationSchema,
    action,
    onReady,
    valuesFormat,
    onError,
    onSuccess,
    validateOnChange = false,
  }) =>
  (WrappedForm) => {
    const FormComponent = withFormik({
      mapPropsToValues: () => initialValues,
      validateOnChange,
      validationSchema,
      handleSubmit: (values, { props, ...formState }) => {
        onReady && onReady({ props, values, formState })
        const params = typeof valuesFormat === 'function' ? valuesFormat({ props, values, formState }) : { ...values }
        if (action) {
          props.dispatch(action(params)).then(({ data }) => {
            onSuccess && onSuccess({ data, props, values, action, formState })
          }).catch(error => {
            error && onError && onError({ error, props, values })
          }).finally(() => formState.setSubmitting(false))
        } else {
          onSuccess && onSuccess({ props, values, formState })
        }
      },
    })(WrappedForm)
    return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
  }

export default withSecurityForm
