import { cToBalance } from 'slices/transfer'
import { withFormik } from 'formik'
import { connect } from 'react-redux'

const mapStateToProps = ({ transfer: { error, loading, ...props }, user }) => ({
  loading,
  error,
  user,
  transferData: props
})

const mapDispatchToProps = dispatch => ({
  cToBalance: values => dispatch(cToBalance(values)), //申请转账
  dispatch: dispatch
})

export default ({
  initialValues,
  validationSchema,
  next = 'cToBalance',
  onReady,
  onSuccess,
  onError
}) => WrappedForm => {
  const FormComponent = withFormik({
    mapPropsToValues: () => initialValues,
    validateOnChange: true,
    validationSchema,
    handleSubmit: (values, { setFieldError, setSubmitting, props }) => {
      onReady && onReady({ props, values })
      props[next](values)
        .then(data => {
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
