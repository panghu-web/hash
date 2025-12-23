/**
 * 适用于 实名认证表单/验证手机号表单/绑定邮箱表单/修改登录密码/更新生日-微信号-QQ号
 */

import { withFormik } from 'formik'
import { connect } from 'react-redux'
import {
  confirmIdent,
  confirmPhone,
  requestEmailConfirm,
  changePassword,
  changeWhPassword,
  userInfoUpdate,
  bindPhone
} from 'slices/user'
import { sendCode } from 'slices/register'

const mapStateToProps = ({ user }) => ({
  ...user
})

const mapDispatchToProps = dispatch => ({
  confirmIdent: values => dispatch(confirmIdent(values)), //绑定实名
  confirmPhone: values => dispatch(confirmPhone(values)), //绑定手机号(需要登录密码参数)
  requestEmailConfirm: values => dispatch(requestEmailConfirm(values)), //绑定邮箱
  changePassword: values => dispatch(changePassword(values)), //修改登录密码
  changeWhPassword: values => dispatch(changeWhPassword(values)), //修改存款密码
  userInfoUpdate: values => dispatch(userInfoUpdate(values)), //更新修改登录密码/更新生日-微信号-QQ号
  bindPhone: values => dispatch(bindPhone(values)), //绑定手机号（不需要登录密码）
  sendCode: values => dispatch(sendCode(values)) //发送验证码
})

const withBindForm = ({
  initialValues,
  validationSchema,
  next,
  onReady,
  onSuccess,
  onError,
  ...props
}) => WrappedForm => {
  const FormComponent = withFormik({
    enableReinitialize: true, // 重新初始化表单
    mapPropsToValues: props => {
      let s
      for (s in initialValues) {
        if (s === 'phone') {
          //特殊清楚 绑定手机号
          initialValues[s] = props['changedPhone'] || props[s] || ''
        } else {
          initialValues[s] = props[s] || ''
        }
      }
      return initialValues
    },
    validateOnChange: false,
    validationSchema,
    handleSubmit: (
      values,
      { setFieldError, setSubmitting, props, ...rest }
    ) => {
      onReady && onReady({ props, values, rest })
      props[next](values)
        .then(data => {
          onSuccess({ data, ...props, ...rest })
        })
        .catch(error => {
          const { message } = error
          onError(message)
          setFieldError(Object.keys(initialValues)[0], message)
        })
        .finally(() => setSubmitting(false))
    }
  })(WrappedForm)
  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}

export default withBindForm
