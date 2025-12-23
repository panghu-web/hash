import React, { useEffect, useState, useMemo } from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import withCounter from 'hoc/withCounter'
import { Flex, CenterFlex, BetweenFlex, Button, Text } from 'components/El'
import { withForm, Success } from 'components/ChangePassword'
import FormField from 'components/FormField'
import HelpServer from 'components/HelpServer'
import { EmailAndCodeSchema } from 'schema/user'
import IconFont from '../../../../../../components/IconFont'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 60px 10px;
  overflow: hidden;
`
//已绑定邮箱状态修改密码
const SendButton = styled(Text)`
  position: absolute;
  right: 10px;
  top: 15px;
  z-index: 10;
`
const CounterButton = withCounter(SendButton, {})

const BorderBottom = styled.div`
  padding-bottom: 20px;
  border-bottom: 1px solid #e7ebf9;
  width: 100%;
  margin-bottom: 20px;
`
const Title = () => (
  <BorderBottom>
    <Text color={'#575e71'} fontSize={'20px'}>
      安全中心
    </Text>
  </BorderBottom>
)

const TitleTop = () => (
  <Flex
    justifyContent={'space-between'}
    style={{ padding: '0 40px', width: '100%' }}
  >
    <Text color={'#575e71'} fontSize={'18px'}>
      绑定邮箱
    </Text>
    <Text>
      <IconFont
        className="icon-fanhui"
        style={{ fontSize: '16px', marginLeft: '10px' }}
        color={'#5180f6'}
      />
      <Text
        color={'#5180f6'}
        fontSize={'16px'}
        onClick={() => {
          navigate('/user/safety')
        }}
      >
        返回账户设置
      </Text>
    </Text>
  </Flex>
)

const BindEmailForm = ({
  setFieldValue,
  setFieldError,
  setFieldTouched,
  handleSubmit,
  values,
  sendEmailCode,
  setStep,
  errors,
  touched,
  ...props
}) => {
  const { t } = useTranslation()
  const { email_confirmed, two_factor_auth } = useSelector(state => state.user)
  const enabled_google = two_factor_auth?.enabled_google || false
  const [counter, setCounter] = useState(false)
  const handleSendCode = () => {
    if (errors.email) {
      setFieldError('email', errors.email)
      return
    }
    sendEmailCode({
      email: values.email,
      event: email_confirmed ? 'change_mail' : 'bind_email'
    })
      .then(res => {
        setCounter(true)
        setFieldError(
          'email',
          `${t('验证码已发送至')}${values.email}${t('，15分钟内有效')}`
        )
      })
      .catch(error => {
        error && Toast.fail(error.message, 1)
      })
  }
  useEffect(() => {
    setFieldTouched('email', false)
  }, [setFieldTouched])
  // const [active, setActive] = useState(false)
  const active = useMemo(() => {
    if (enabled_google) {
      return (
        Boolean(values.email) &&
        Boolean(values.code) &&
        Boolean(values.wp_password) &&
        Boolean(values.google_code)
      )
    }
    return (
      Boolean(values.email) &&
      Boolean(values.code) &&
      Boolean(values.wp_password)
    )
  }, [
    enabled_google,
    values.code,
    values.email,
    values.google_code,
    values.wp_password
  ])

  return (
    <>
      <Title />
      <TitleTop />
      <Form
        onSubmit={handleSubmit}
        style={{ width: '361px', margin: '0 auto' }}
      >
        <CenterFlex
          flexDirection="column"
          bg="#fff"
          borderRadius="8px"
          padding="15px"
          style={{ position: 'relative' }}
        >
          <Flex color="#575e71" fontSize="16px" mb="10px">
            {t(email_confirmed ? '新邮箱地址' : '邮箱地址')}
          </Flex>
          <CenterFlex height="auto" style={{ position: 'relative' }}>
            {counter ? (
              <CounterButton
                fontSize="16px"
                color="#aab7cf"
                format={num => `${num}${t('秒后重新发送')}`}
                handleDone={() => {
                  setCounter(false)
                }}
              />
            ) : (
              <SendButton
                fontSize="16px"
                color="active"
                onClick={() => {
                  setFieldTouched('email', true)
                  handleSendCode()
                }}
              >
                {t('发送验证码')}
              </SendButton>
            )}
            <FormField
              label={t('邮箱地址')}
              placeholder={t('请输入邮箱地址')}
              name="email"
              type="text"
              errors={errors}
              touched={touched}
              icon="email"
            />
          </CenterFlex>
          <Flex color="#575e71" fontSize="16px" mb="10px">
            {t('验证码')}
          </Flex>
          <CenterFlex height="auto" style={{ position: 'relative' }}>
            <FormField
              label={t('验证码')}
              placeholder={t('请输入邮箱验证码')}
              name="code"
              type="text"
              errors={errors}
              touched={touched}
              icon="username"
            />
          </CenterFlex>

          <BetweenFlex color="#575e71" fontSize="16px" mb="10px">
            {t('资金密码')}
            <Text
              fontSize="16px"
              color="active"
              onClick={() => navigate('/user/reset_wp')}
            >
              {t('忘记密码？')}
            </Text>
          </BetweenFlex>
          <CenterFlex height="auto" style={{ position: 'relative' }}>
            <FormField
              label={t('资金密码')}
              placeholder={t('请输入资金密码')}
              name="wp_password"
              type="password"
              errors={errors}
              touched={touched}
              icon="password"
            />
          </CenterFlex>
          {enabled_google && (
            <>
              <Flex color="#575e71" fontSize="16px" mb="10px">
                {t('谷歌验证码')}
              </Flex>
              <CenterFlex height="auto" style={{ position: 'relative' }}>
                <FormField
                  label={t('谷歌验证码')}
                  placeholder={t('请输入谷歌验证码')}
                  name="google_code"
                  type="text"
                  errors={errors}
                  touched={touched}
                  icon="username"
                  suffix="copy"
                  onPaste={text => setFieldValue('google_code', text)}
                />
              </CenterFlex>
            </>
          )}

          <CenterFlex bg="active" height="40px" borderRadius="8px">
            <Button
              color="white"
              width="100%"
              height="100%"
              fontSize="16px"
              fontWeight="bold"
              type="submit"
              disabled={!active}
              bg={!active ? '#c5cee0' : 'active'}
            >
              {t('确定')}
            </Button>
          </CenterFlex>
          <Flex height="auto" mt="16px">
            <Text color="#ff3636" fontSize="16px">
              温馨提示：
              <Text color="#575e71" fontSize="16px">
                若未收到验证码邮件，请前
                <Text color="#ff3636" fontSize="16px">
                  垃圾邮件
                </Text>
                查阅
              </Text>
            </Text>
          </Flex>
        </CenterFlex>
        <HelpServer mt="10px" />
      </Form>
    </>
  )
}
const BindEmail = ({ onSuccess, ...props }) => {
  const { email_confirmed, two_factor_auth } = useSelector(state => state.user)
  const Component = withForm({
    initialValues: {
      code: '',
      email: ''
    },
    validationSchema: EmailAndCodeSchema(two_factor_auth),
    next: 'bindEmail',
    onSuccess: () => {
      // onSuccess && onSuccess()
      navigate(-1)
      Toast.success(email_confirmed ? '修改成功！' : '绑定成功！', 2)
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(BindEmailForm)
  return <Component {...props} />
}
export default () => {
  // const { t } = useTranslation()
  const { email_confirmed } = useSelector(state => state.user)
  // const title = email_confirmed ? t('修改邮箱') : t('绑定邮箱')
  const Component = BindEmail
  const [status, setStatus] = useState('form')
  return (
    <Layout>
      {status === 'form' && (
        <Component
          onSuccess={() => {
            setStatus('success')
          }}
        />
      )}
      {status === 'success' && (
        <Success
          text={email_confirmed ? '邮箱修改成功！' : '邮箱绑定成功！'}
          style={{ boxShadow: '0 0 16px 0 #cfdff0' }}
          handleClick={() => {
            navigate('/user/safety')
          }}
        />
      )}
    </Layout>
  )
}
