import { withdrawal } from 'slices/withdrawal'
import { withFormik } from 'formik'
import { connect } from 'react-redux'
import { setDefaultCard } from 'slices/card'
import { hideMask } from 'slices/ui'
/**
 * 支付宝提款下单高阶组件
 */

const mapStateToProps = ({ withdrawal: { error, loading }, wallet, site }) => ({
  loading,
  error,
  availableBalance: wallet.available_balance,
  amount_recommend: site.amount_recommend
})

const mapDispatchToProps = dispatch => ({
  withdrawal: values => dispatch(withdrawal(values)), //申请提款
  setDefaultCard: id => dispatch(setDefaultCard(id)),
  onSuccess: () => dispatch(hideMask(false)),
  dispatch: dispatch
})

/**
 *  支付宝提款下单高阶组件
 * @param initialValues
 * @param validationSchema
 * @param next
 * @param onReady
 * @param onSuccess
 * @param onError
 * @returns {function(*=)}
 */
const withAlipayDrawal = ({
  initialValues,
  validationSchema,
  next = 'withdrawal',
  onReady,
  onSuccess,
  onError
}) => WrappedForm => {
  const FormComponent = withFormik({
    mapPropsToValues: ({ amount_recommend }) =>
      amount_recommend
        ? { ...initialValues, amount: amount_recommend }
        : initialValues,
    validateOnChange: false,
    validationSchema,
    handleSubmit: (values, { setFieldError, setSubmitting, props }) => {
      onReady && onReady({ props, values })
      if (Number(props.availableBalance) < Number(values.amount)) {
        setFieldError('amount', '提现不能超过用户可用余额')
        setSubmitting(false)
        return
      }
      props[next](values)
        .then(data => {
          props.onSuccess()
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

export default withAlipayDrawal
