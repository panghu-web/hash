import { register } from 'slices/register'
import { withFormik } from 'formik'
import { connect } from 'react-redux'

const mapStateToProps = ({
  security: { error, securityLoading, ...props },
  user
}) => ({
  loading: securityLoading,
  error,
  user,
  securityData: props
})

const mapDispatchToProps = dispatch => ({
  register: values => dispatch(register(values)), // 注册
  dispatch: dispatch
})

export default ({
  initialValues,
  validationSchema,
  next = 'register',
  onReady,
  onSuccess,
  onError
}) => WrappedForm => {
  const FormComponent = withFormik({
    mapPropsToValues: () => initialValues,
    validateOnChange: true,
    validationSchema,
    handleSubmit: (
      values,
      { setFieldError, setSubmitting, resetForm, props }
    ) => {
      onReady && onReady({ props, values })
      onSuccess && onSuccess({ props, values, resetForm })
      // props[next](values)
      //   .then(data => {
      //     onSuccess && onSuccess({ props, values, resetForm })
      //   })
      //   .catch(error => {
      //     onError && onError({ error, props, setFieldError })
      //   })
      //   .finally(() => setSubmitting(false))
    }
  })(WrappedForm)
  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}
