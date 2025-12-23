import React, { useRef } from 'react'
import { compose } from 'redux'
import { connect } from 'react-redux'
import { withFormik } from 'formik'
import { DepositSchema, DepositSchemareal, amountRange } from 'schema/deposit'
import { deposit } from 'slices/recharge'

const mapStateToProps = ({ recharge, channel, user, cards }) => ({
  loading: recharge.rechargeLoading,
  error: recharge.error,
  channels: channel.channels,
  user,
  cards
})

const mapDispatchToProps = dispatch => ({
  deposit: values => dispatch(deposit(values))
})

const mapPropsToValues = ({ channel, user }) => {
  const { id, name } = channel
  const defaultValues = {
    channel_id: id,
    channel_name: name,
    currency: 3,
    amount: ''
  }
  if (
    [
      'kkpay',
      'rgalipay',
      'dceppay',
      'qqpay',
      'wxpay',
      'bank'
    ].includes(name)
  ) {
    defaultValues.real_name = user?.real_name || ''
  }
  const depositParamsObj = {
    dceppay: defaultValues,
    qqpay: defaultValues,
    wxpay: defaultValues,
    rgalipay: defaultValues,
    alipay: defaultValues,
    kkpay: defaultValues,
    bopay: defaultValues,
    gopay: defaultValues,
    topay: defaultValues,
    okpay: defaultValues,
    bank: defaultValues
  }
  return depositParamsObj[name] || defaultValues
}

const withRecharge = Form => {
  const EnhanceForm = compose(
    connect(mapStateToProps, mapDispatchToProps),
    withFormik({
      mapPropsToValues,
      validationSchema: props => props.validationSchema,
      enableReinitialize: true,
      validateOnChange: false,
      handleSubmit: (values, { setFieldError, setSubmitting, props }) => {
        props.onReady && props.onReady({ props, values })
        let refWindow = undefined
        const { formRef } = props
        const isFixedInline = ['rgalipay', 'bank'].includes(values.channel_name)
        const isRedirect =
          props.channel?.pay_method === 'redirect' && !isFixedInline
        if (isRedirect) {
          // refWindow = window.open()
          if (window.webkit?.messageHandlers?.TzSar) {
            refWindow = window.webkit.messageHandlers.TzSar
          } else if (window.AndroidWebView) {
            refWindow = window.AndroidWebView
          } else {
            refWindow = window.open()
          }
        }
        const action = props.deposit
        action &&
          action(values)
            .then(res => {
              if (
                res?.credential?.type === 'redirect' &&
                refWindow &&
                isRedirect
              ) {
                if (window.webkit?.messageHandlers?.TzSar) {
                  refWindow.postMessage({
                    body: res?.credential?.url
                  })
                } else if (window.AndroidWebView) {
                  refWindow.postMessage(
                    JSON.stringify({
                      type: 'pay',
                      data: res?.credential?.url
                    })
                  )
                } else {
                  refWindow.location.href = res?.credential?.url
                }
              }

              if (isFixedInline) {
                if (formRef?.current?.openEmbeddedManualPayment) {
                  formRef.current.openEmbeddedManualPayment({
                    data: res,
                    isFixedInline
                  })
                }
                return
              }
              props.onSuccess &&
                props.onSuccess({ props, data: res, isFixedInline })
            })
            .catch(error => {
              setFieldError('amount', error.message)
              props.onError && props.onError({ props, error })
              refWindow && refWindow.close && refWindow.close()
            })
            .finally(() => {
              setSubmitting(false)
            })
      }
    })
  )(Form)
  return props => <EnhanceForm {...props} />
}
// ['rgalipay', 'alipay', 'kkpay'] 保留实名
const schemasMap = {
  rgalipay: DepositSchemareal,
  kkpay: DepositSchemareal,

  alipay: DepositSchema,

  dceppay: DepositSchema,
  qqpay: DepositSchema,
  wxpay: DepositSchema,
  bopay: DepositSchema,
  gopay: DepositSchema,
  topay: DepositSchema,
  okpay: DepositSchema,
  bank: DepositSchema
}
const getValidationSchema = props => {
  const { channel } = props
  const { amount_min, amount_max, name } = channel
  const schema = schemasMap[name] || DepositSchema
  return schema({ amount: amountRange(amount_min, amount_max) })
}

export const renderDepositForm = forms => {
  const handleWithRecharge = _forms => withRecharge(_forms || forms.DepositForm)
  const FormMaps = {
    default: handleWithRecharge(forms.DepositForm) //DepositForm,
  }
  return props => {
    const { channel } = props
    const { name } = channel
    const Form = FormMaps[name] || FormMaps.default
    const formRef = useRef(null)
    return (
      <Form
        {...props}
        validationSchema={getValidationSchema({ channel })}
        formRef={formRef}
      />
    )
  }
}
