import {
  bindGoogleqr,
  updateGoogleSwitch,
  checkFundPassword,
  unbindGoogleqr,
  googleChange
} from 'slices/security'
import { securityLogin, securityLoginWithOneItem, tgLogin } from 'slices/login'
import withForm from './withForm'
import { connect } from 'react-redux'
import {
  bindAddress,
  bindEmail,
  bindPhone,
  checkSecurityLock,
  setRealName,
  setSecurity,
  setSecurityLock,
  setWpPass,
  updateEmail,
  updatePassword,
  updatePhone,
  updateSecurity,
  updateWpPass,
  updateAddress,
  getAddressDetail,
  deleteAddress
} from 'slices/user'
import { addCard, editCard, delCard, getCardDetail } from 'slices/cards'

const mapStateToProps = ({
  security: { error, securityLoading, ...props },
  user
}) => ({
  loading: securityLoading,
  error,
  user,
  securityData: props,
  errors: error
})

const mapDispatchToProps = dispatch => ({
  bindGoogleqr: values => dispatch(bindGoogleqr(values)), // 安全验证
  unbindGoogleqr: values => dispatch(unbindGoogleqr(values)), // 安全验证
  updateGoogleSwitch: values => dispatch(updateGoogleSwitch(values)), // 安全验证 - 资金密码
  bindAddress: values => dispatch(bindAddress(values)),
  checkFundPassword: values => dispatch(checkFundPassword(values)),
  tgLogin: values => dispatch(tgLogin(values)), // 安全验证 - TG登录
  bindEmail: values => dispatch(bindEmail(values)),
  bindPhone: values => dispatch(bindPhone(values)),
  updateEmail: values => dispatch(updateEmail(values)),
  setRealName: values => dispatch(setRealName(values)),
  setWpPass: values => dispatch(setWpPass(values)),
  updateWpPass: values => dispatch(updateWpPass(values)),
  updatePassword: values => dispatch(updatePassword(values)),
  setSecurity: values => dispatch(setSecurity(values)),
  updateSecurity: values => dispatch(updateSecurity(values)),
  checkSecurityLock: values => dispatch(checkSecurityLock(values)),
  setSecurityLock: values => dispatch(setSecurityLock(values)),
  updatePhone: values => dispatch(updatePhone(values)),
  updateAddress: values => dispatch(updateAddress(values)),
  delCard: values => dispatch(delCard(values)),
  addCard: values => dispatch(addCard(values)),
  editCard: values => dispatch(editCard(values)),
  securityLogin: values => dispatch(securityLogin(values)),
  securityLoginWithOneItem: values =>
    dispatch(securityLoginWithOneItem(values)),
  getAddressDetail: values => dispatch(getCardDetail(values)),
  googleChange: values => dispatch(googleChange(values)),
  dispatch: dispatch
})

const actionMap = {
  bindGoogleqr,
  updateGoogleSwitch,
  checkFundPassword,
  tgLogin,
  bindEmail,
  updateEmail,
  setRealName,
  bindPhone,
  setWpPass,
  updateWpPass,
  updatePassword,
  setSecurity,
  updateSecurity,
  unbindGoogleqr,
  checkSecurityLock,
  setSecurityLock,
  updatePhone,
  bindAddress,
  updateAddress,
  getAddressDetail,
  deleteAddress,
  delCard,
  addCard,
  editCard,
  securityLogin,
  securityLoginWithOneItem,
  getCardDetail,
  googleChange
}

export default ({
  initialValues,
  validationSchema,
  next = 'bindGoogleqr',
  onReady,
  onSuccess,
  onError,
  tabList = null,
  defaultTab = null,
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

  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}
