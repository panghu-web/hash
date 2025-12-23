import { saveEnvelopesConf, sendEnvelope } from 'slices/envelope'
import { connect } from 'react-redux'
import withForm from './withForm'

const mapStateToProps = ({
  envelope: { error, envelopeLoading, ...props },
  user
}) => ({
  loading: envelopeLoading,
  error,
  user,
  envelopeData: props
})

const mapDispatchToProps = dispatch => ({
  sendEnvelope: values => dispatch(sendEnvelope(values)), // 发送红包
  saveEnvelopesConf: values => dispatch(saveEnvelopesConf(values)) // 保存红包基础配置
})

export default ({
  initialValues,
  validationSchema,
  next = 'sendEnvelope',
  onReady,
  onSuccess,
  onError,
  ...props
}) => WrappedForm => {
  const FormComponent = withForm({
    mapPropsToValues: () => initialValues,
    validateOnChange: true,
    validationSchema,
    handleSubmit: (
      values,
      { setFieldError, setSubmitting, resetForm, props }
    ) => {
      onReady && onReady({ props, values })
      props[next](values)
        .then(data => {
          onSuccess && onSuccess({ props, data, values, resetForm })
        })
        .catch(error => {
          error && onError && onError({ error, props, setFieldError })
        })
        .finally(() => setSubmitting(false))
    },
    ...props
  })(WrappedForm)
  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}
