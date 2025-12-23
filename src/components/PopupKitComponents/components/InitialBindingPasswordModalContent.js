import React, { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { genInitialBindSchema } from 'schema/user'
import FormField from 'components/FormField'
import { Toast } from 'antd-mobile'
import withForm from 'hoc/withForm'
import { StartFlex, CenterFlex, Text } from 'components/El'
import { ListLoading } from 'components/Loading'
import Service from 'components/Service'
import { useSelector } from 'react-redux'
import { securityLogin } from 'slices/login'
import { navigate } from '@reach/router'
import { FadingCircle } from 'styled-spinkit'
import { SetSecurity, SecurityTips } from 'components/Security'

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
  const { loading } = useSelector(state => state.login)

  return (
    <>
      <StartFlex
        flexDirection="column"
        alignItems="flex-start"
        bg="#fff"
        padding="10px"
        style={{
          maxHeight: '70vh',
          overflow: 'auto',
          gap: '5px'
        }}
      >
        {loading && <ListLoading />}
        <>
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('修改密码')}
          </Text>
          <FormField
            label={t('密码')}
            placeholder={t('请输入密码')}
            name="new_password"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />
          <FormField
            label={t('确认密码')}
            placeholder={t('请再次输入密码')}
            name="new_password1"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />
        </>
        <Text lineHeight="30px" color="#575e71" fontSize="14px">
          {t('设置资金密码')}
        </Text>
        <FormField
          label={t('资金密码')}
          placeholder={t('请输入资金密码')}
          name="wp_password"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <FormField
          label={t('确认资金密码')}
          placeholder={t('请再次输入资金密码')}
          name="wp_password2"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <SetSecurity
          values={values}
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
        />
        <SecurityTips />
      </StartFlex>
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
              } else if (values.wp_password !== values.wp_password2) {
                setFieldError('wp_password', '两次密码不一致')
                setFieldError('wp_password2', '两次密码不一致')
              } else if (values.new_password !== values.new_password1) {
                setFieldError('new_password', '两次密码不一致')
                setFieldError('new_password1', '两次密码不一致')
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

//初始绑定资金密码 密保问题 重置密码
const InitialBindingPasswordModalContent = ({ extra, hideClick }) => {
  const { values } = extra
  const { security_questions } = useSelector(state => state.hash)
  const initialValues = useMemo(
    () => ({
      ...values,
      new_password: '',
      new_password1: '',
      wp_password: '',
      wp_password2: '',
      security_question: security_questions[0],
      security_reminder: '',
      security_code: ''
    }),
    [values, security_questions]
  )
  const Component = useMemo(
    () =>
      withForm({
        initialValues,
        validationSchema: genInitialBindSchema(Object.keys(initialValues)),
        validateOnChange: true,
        action: securityLogin,
        onSuccess: ({ props, values, formState }) => {
          navigate('/user/home')
          hideClick()
        },
        onError: ({ error }) => {
          Toast.fail(error.message, 2)
        },
        valuseFormat: ({ wp_password2, new_password1, ...v }) => v
      })(FormUi),
    [initialValues, hideClick]
  )
  return <Component extra={extra} />
}

export default InitialBindingPasswordModalContent
