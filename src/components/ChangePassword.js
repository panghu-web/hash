import React from 'react'
import { useTranslation } from 'react-i18next'
import withBasicForm from 'hoc/withForm'
import { connect } from 'react-redux'
import Icon from 'components/IconFont'
import HelpServer from 'components/HelpServer'
import { CenterFlex, Text } from 'components/El'
import {
  resetPws,
  resetPwsUsername,
  resetPwsEmailConfirmed,
  resetPwsTransfer,
  bindEmail,
  sendEmailCode,
  noLoginSendEmailCode,
  resetPwsEmailCode,
  resetPwsPure,
  resetPwsPureByold,
  resetPwsPureBywp,
  resetPwsPureByemail,
  resetPwsPureBytransfer,
  bindAddress,
  setWpPass,
  updateWpPass,
  resetWp,
  securityChangePassword,
  securityResetPwdStep1,
  securityResetPwdStep2,
  forgotPasswordStep1,
  forgotPasswordStep2,
  forgotAccount
} from 'slices/user'
import { addCard, editCard } from 'slices/cards'
import { fetchPostBopayBuyUrl } from 'slices/recharge'
export const withForm = ({
  initialValues,
  validationSchema,
  next = 'resetPws',
  onReady,
  onSuccess,
  onError,
  disabledPropsOnSuccess,
  requiredFields: requiredFieldsProp,
  ...props
}) => WrappedForm => {
  const FormComponent = withBasicForm({
    mapPropsToValues: () => initialValues,
    validateOnChange: true,
    validationSchema,
    handleSubmit: (values, { setFieldError, setSubmitting, props }) => {
      onReady && onReady({ props, values })
      const params = { ...values }
      if (
        params.new_password &&
        params.new_password2 &&
        params.new_password !== params.new_password2
      ) {
        setFieldError('new_password2', '两次密码不一致')
        setSubmitting(false)
        return
      }
      next &&
        props[next](params)
          .then(data => {
            if (!disabledPropsOnSuccess) {
              props.onSuccess && props.onSuccess(props)
            }
            onSuccess && onSuccess({ props, data, values })
          })
          .catch(error => {
            error && onError && onError({ error, props, values })
          })
          .finally(() => setSubmitting(false))
    },
    isInitialValid: false,
    ...props
  })(({ values, errors, touched, loading, ...props }) => {
    return (
      <WrappedForm
        {...props}
        values={values}
        errors={errors}
        touched={touched}
        loading={loading}
      />
    )
  })

  return connect(
    ({ user }) => ({ ...user }),
    dispatch => ({
      dispatch: dispatch,
      resetPws: values => dispatch(resetPws(values)),
      resetPwsUsername: values => dispatch(resetPwsUsername(values)),
      resetPwsEmailConfirmed: values =>
        dispatch(resetPwsEmailConfirmed(values)),
      resetPwsTransfer: values => dispatch(resetPwsTransfer(values)),
      bindEmail: values => dispatch(bindEmail(values)),
      sendEmailCode: values => dispatch(sendEmailCode(values)),
      noLoginSendEmailCode: values => dispatch(noLoginSendEmailCode(values)),
      resetPwsEmailCode: values => dispatch(resetPwsEmailCode(values)),
      resetPwsPure: values => dispatch(resetPwsPure(values)),
      resetPwsPureByold: values => dispatch(resetPwsPureByold(values)),
      resetPwsPureBywp: values => dispatch(resetPwsPureBywp(values)),
      securityResetPwdStep1: values => dispatch(securityResetPwdStep1(values)),
      securityResetPwdStep2: values => dispatch(securityResetPwdStep2(values)),
      securityChangePassword: values =>
        dispatch(securityChangePassword(values)),
      resetPwsPureByemail: values => dispatch(resetPwsPureByemail(values)),
      resetPwsPureBytransfer: values =>
        dispatch(resetPwsPureBytransfer(values)),
      bindAddress: values => dispatch(bindAddress(values)),
      setWpPass: values => dispatch(setWpPass(values)),
      updateWpPass: values => dispatch(updateWpPass(values)),
      resetWp: values => dispatch(resetWp(values)),
      addCard: values => dispatch(addCard(values)),
      editCard: values => dispatch(editCard(values)),
      fetchPostBopayBuyUrl: values => dispatch(fetchPostBopayBuyUrl(values)),
      forgotPasswordStep1: values => dispatch(forgotPasswordStep1(values)),
      forgotPasswordStep2: values => dispatch(forgotPasswordStep2(values)),
      forgotAccount: values => dispatch(forgotAccount(values))
    })
  )(FormComponent)
}
export const Success = ({
  handleClick,
  text = '密码已重置，请重新登录！',
  style = {}
}) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      flexDirection="column"
      bg="#fff"
      borderRadius="8px"
      padding="10px"
      style={style}
    >
      <Icon
        className="icon-xuanze"
        color="active"
        style={{ fontSize: '60px' }}
        mt="10px"
      />
      <Text color="#575e71" fontSize="14px" mt="10px">
        {t(text)}
      </Text>
      <CenterFlex
        width="110px"
        height="40px"
        borderRadius="8px"
        bg="active"
        color="white"
        fontSize="14px"
        mt="20px"
        mb="10px"
        style={{ cursor: 'pointer' }}
        onClick={() => {
          handleClick && handleClick()
        }}
      >
        {t('确认')}
      </CenterFlex>
      <HelpServer />
    </CenterFlex>
  )
}
