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
  dispatch: dispatch
})

export default ({
  initialValues,
  validationSchema,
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
    }
  })(WrappedForm)
  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}
