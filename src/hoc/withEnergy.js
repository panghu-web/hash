import { activeAddress, buyEnergy, buyEnergySmart, buyBandwidth } from 'slices/energy'
import withForm from './withForm'
import { connect } from 'react-redux'

const mapStateToProps = ({
  energy: { error, energyLoading, ...props },
  user
}) => ({
  loading: energyLoading,
  error,
  user,
  energyData: props,
  errors: error
})

const actionMap = {
  buyEnergy,
  activeAddress,
  buyEnergySmart,
  buyBandwidth
}

export default ({
  initialValues,
  validationSchema,
  next = 'buyEnergy',
  onReady,
  onSuccess,
  onError,
  tabList = undefined,
  defaultTab = undefined,
  enableFormCache = false,
  cardId,
  type,
  ...props
}) => WrappedForm => {
  const FormComponent = withForm({
    initialValues,
    validationSchema,
    validateOnChange: true,
    action: actionMap[next],
    valuesFormat: values => {
      // 如果需要 cardId 参数，添加到提交数据中
      if (['getCardDetail', 'delCard'].includes(next) && cardId) {
        values.card_id = cardId
      }

      return values
    },
    onReady,
    onSuccess: ({ data, props, values, formState = {} }) => {
      const resetForm = enableFormCache ? false : formState?.resetForm || false

      onSuccess &&
        onSuccess({
          props,
          data,
          values,
          resetForm
        })
    },
    onError: ({ error, props, values }) => {
      onError &&
        onError({
          error,
          props,
          setFieldError: props.setFieldError
        })
    },
    tabList,
    defaultTab,
    enableFormCache,
    ...props
  })(WrappedForm)

  return connect(mapStateToProps)(FormComponent)
}
