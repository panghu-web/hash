import { withdrawal } from 'slices/withdrawal'
import { connect } from 'react-redux'
import withForm from './withForm'
const mapStateToProps = ({
  withdrawal: { error, withdrawalLoading, ...props },
  user
}) => ({
  loading: withdrawalLoading,
  error,
  user,
  withdrawalData: props
})

const mapDispatchToProps = dispatch => ({
  withdrawal: values => dispatch(withdrawal(values)), //申请提款
  dispatch: dispatch
})

export default ({
  initialValues,
  validationSchema,
  next = 'withdrawal',
  onReady,
  onSuccess,
  onError,
  ...props
}) => WrappedForm => {
  const FormComponent = withForm({
    mapPropsToValues: () => initialValues,
    validateOnChange: true,
    validationSchema,
    handleSubmit: (values, { setFieldError, setSubmitting, props }) => {
      onReady && onReady({ props, values })
      props[next](values)
        .then(data => {
          onSuccess && onSuccess({ props, data, values })
        })
        .catch(error => {
          // const { message } = error
          // let errorFiled = 'amount'
          // if (message.includes('密码')) {
          //   errorFiled = 'wp_password'
          // }
          // setFieldError(errorFiled, message)
          error && onError && onError({ error, props, values })
        })
        .finally(() => setSubmitting(false))
    },
    ...props
  })(WrappedForm)
  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}
