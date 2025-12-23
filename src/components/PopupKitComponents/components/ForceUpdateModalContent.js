import React, { useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { genForceUpdateSchema } from 'schema/user'
import FormField from 'components/FormField'
import { Toast } from 'antd-mobile'
import withForm from 'hoc/withForm'
import { CenterFlex, Text } from 'components/El'
import { ListLoading } from 'components/Loading'
import Service from 'components/Service'
import { useDispatch, useSelector } from 'react-redux'
import { securityReset } from 'slices/login'
import { navigate } from '@reach/router'
import { FadingCircle } from 'styled-spinkit'
import { SetSecurity, SecurityTips, SecurityField } from 'components/Security'
import { setShowModal } from 'slices/ui'
import { profile } from 'slices/user'

const FormUi = ({
  handleSubmit,
  values,
  setFieldValue,
  validateForm,
  setFieldError,
  errors,
  touched,
  odds = [],
  isMin = true,
  extra = {},
  hideClick,
  ...props
}) => {
  const { t } = useTranslation()
  const { security_question, security_reminder } = extra
  const { loading } = useSelector(state => state.login)
  return (
    <>
      <div
        style={{
          maxHeight: '60vh',
          overflow: 'auto',
          flexDirection: 'column',
          alignItems: 'flex-start',
          padding: '10px',
          background: '#fff',
          boxSizing: 'border-box',
          width: '100%'
        }}
      >
        {loading && <ListLoading />}
        <Text color="#FF3636" fontSize="12px" lineHeight="20px">
          您的账号存在被盗号风险。为确保账号安全，请重新设置更
          为复杂的密码和密保！
        </Text>
        <FormField
          label={t('密码')}
          placeholder={t('请输入旧密码')}
          name="password"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <FormField
          label={t('密码')}
          placeholder={t('请输入新的密码')}
          name="new_password"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <FormField
          label={t('确认密码')}
          placeholder={t('请再次输入新密码')}
          name="new_password2"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <SecurityField
          values={values}
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
          _security_question={security_question}
          _security_reminder={security_reminder}
          security_code_field="security_code"
        />

        <SetSecurity
          values={values}
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
          isReset={true}
          security_question_field="security_question2"
          security_code_field="security_code2"
          security_reminder_field="security_reminder2"
        />
        <SecurityTips />
      </div>
      <CenterFlex height="auto" padding="10px 10px 0">
        <CenterFlex
          height="40px"
          bg={true ? 'active' : '#c5cee0'}
          borderRadius="8px"
          onClick={() => {
            if (loading) return
            validateForm().then(e => {
              const errorsText = Object.values(e).join(',')
              if (errorsText) {
                Toast.fail(errorsText, 1.5)
              } else if (values.new_password !== values.new_password2) {
                setFieldError('new_password', '两次密码不一致')
                setFieldError('new_password2', '两次密码不一致')
              } else if (values.security_reminder === values.security_code) {
                setFieldError('security_reminder', '密保问题不能和密保提示一样')
                setFieldError('security_code', '密保问题不能和密保提示一样')
                Toast.fail('密保问题不能和密保提示一样', 2)
              } else {
                handleSubmit()
              }
            })
          }}
        >
          {loading ? (
            <>
              <CenterFlex width="18px" height="18px">
                <FadingCircle size={16} color={'white'} />
              </CenterFlex>
              <Text fontSize="14px" color="white" ml="5px">
                loading...
              </Text>
            </>
          ) : (
            <Text fontSize="14px" color={true ? 'white' : '#909fbb'}>
              {t('确定')}
            </Text>
          )}
        </CenterFlex>
      </CenterFlex>
      <Service />
    </>
  )
}

const ForceUpdateModalContent = ({ extra, hideClick }) => {
  const {
    isEnabledGoogle,
    isRiskAccount,
    values,
    security_key,
    security_question /*, security_reminder*/
  } = extra
  const { security_questions } = useSelector(state => state.hash)
  const dispatch = useDispatch()
  const jump = useCallback(
    isVerifiedGoogle => {
      if (isVerifiedGoogle) {
        dispatch(setShowModal({ type: 'securityPassword' }))
      } else {
        navigate('/user/authenticator')
      }
    },
    [dispatch]
  )

  const initialValues = useMemo(
    () => ({
      ...values,
      security_key,
      password: '',
      security_question,
      security_code: '',
      security_question2: security_questions[0],
      security_code2: '',
      security_reminder2: '',
      new_password: '',
      new_password2: ''
    }),
    [values, security_key, security_question, security_questions]
  )
  const Component = useMemo(
    () =>
      withForm({
        initialValues,
        validationSchema: genForceUpdateSchema(Object.keys(initialValues)),
        validateOnChange: true,
        action: securityReset,
        onSuccess: ({ props, values, formState }) => {
          navigate('/')
          if (isEnabledGoogle || !isRiskAccount) {
            hideClick()
          } else {
            props
              .dispatch(profile())
              .then(res => {
                console.log(res)
                props.dispatch(
                  setShowModal({
                    type: 'Message',
                    extra: {
                      maxWidth: '500px',
                      message: `为保障您的账号安全，建议您开启谷歌验证功能！`,
                      onConfirm: () => {
                        console.log(res)
                        jump(res.two_factor_auth?.verified_google)
                      },
                      onCancel: () => {
                        hideClick && hideClick()
                      },
                      confirmText: '前往开启'
                    }
                  })
                )
              })
              .catch(error => {
                error && Toast.fail(error.message, 1.5)
              })
          }
        },
        onError: ({ error }) => {
          error && Toast.fail(error.message, 2)
        },
        valuesFormat: ({ wp_password1, new_password1, ...v }) => v
      })(FormUi),
    [initialValues, hideClick, isEnabledGoogle, isRiskAccount, jump]
  )
  return <Component extra={extra} />
}

export default ForceUpdateModalContent
