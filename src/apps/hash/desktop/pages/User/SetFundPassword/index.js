import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'
import { Form } from 'formik'
import { Toast } from 'antd-mobile'
import { TitleTop } from 'components/Header'
import { withForm } from 'components/ChangePassword'
import { CenterFlex, Button, BetweenFlex, Text } from 'components/El'
import FormField from 'components/FormField'
import HelpServer from 'components/HelpServer'
import { updateWpPassSchema, setWpPassSchema } from 'schema/user'

const Layout = styled.div`
  position: relative;
  min-height: 750px;
  width: 100%;
  box-sizing: border-box;
  padding: 60px 10px;
  overflow: hidden;
`
//设置资金密码
const SetWpForm = ({
  setStep,
  handleSubmit,
  values,
  errors,
  touched,
  ...props
}) => {
  // const { two_factor_auth } = useSelector(state => state.user)
  const { t } = useTranslation()
  // const enabled_google = two_factor_auth?.enabled_google || false
  const [active, setActive] = useState(false)
  useEffect(() => {
    if (values.password && values.wp_password && values.wp_password2) {
      setActive(true)
    } else {
      setActive(false)
    }
  }, [values])
  return (
    <Form onSubmit={handleSubmit} style={{ width: '360px,', margin: '0 auto' }}>
      <CenterFlex
        flexDirection="column"
        borderRadius="8px"
        padding="15px 10px"
        style={{ position: 'relative', width: '360px', margin: '0 auto' }}
      >
        <CenterFlex
          width="auto"
          height="auto"
          fontSize="14px"
          color="active"
          onClick={() => {
            navigate('/user/change_password')
          }}
          style={{
            position: 'absolute',
            right: '25px',
            top: '26px',
            zIndex: 1
          }}
        >
          {t('忘记密码')}？
        </CenterFlex>
        <FormField
          label={t('登录密码')}
          placeholder={t('请输入登录密码')}
          name="password"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <FormField
          label={t('资金密码')}
          placeholder={t('请输入资金密码')}
          name="wp_password"
          type="password"
          errors={errors}
          touched={touched}
          icon="wp_password"
        />
        <FormField
          label={t('资金密码')}
          placeholder={t('请再次输入资金密码')}
          name="wp_password2"
          type="password"
          errors={errors}
          touched={touched}
          icon="wp_password"
        />
        {/* {enabled_google && (
          <>
            <CenterFlex height="auto" style={{ position: 'relative' }}>
              <FormField
                label={t('谷歌验证码')}
                placeholder={t('请输入谷歌验证码')}
                name="google_code"
                type="text"
                errors={errors}
                touched={touched}
                icon="username"
              />
            </CenterFlex>
          </>
        )} */}
        <CenterFlex bg="active" height="40px" borderRadius="8px">
          <Button
            color="white"
            width="100%"
            height="100%"
            fontSize="14px"
            fontWeight="bold"
            type="submit"
            disabled={!active}
            bg={!active ? '#c5cee0' : 'active'}
          >
            {t('确认')}
          </Button>
        </CenterFlex>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Form>
  )
}
const SetWp = ({ onSuccess }) => {
  const Component = withForm({
    initialValues: {
      password: '',
      wp_password: '',
      wp_password2: ''
    },
    validationSchema: setWpPassSchema,
    next: 'setWpPass',
    onSuccess: ({ data }) => {
      Toast.success(data?.message, 2)
      onSuccess && onSuccess()
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(SetWpForm)
  return <Component />
}
//修改资金密码
const UpdateWpForm = ({
  setStep,
  handleSubmit,
  values,
  errors,
  touched,
  setFieldValue,
  ...props
}) => {
  const { t } = useTranslation()
  const { two_factor_auth } = useSelector(state => state.user)
  const enabled_google = two_factor_auth?.enabled_google || false
  const [active, setActive] = useState(false)
  useEffect(() => {
    if (
      enabled_google &&
      values.wp_password &&
      values.new_wp_password &&
      values.new_wp_password2 &&
      values.google_code
    ) {
      setActive(true)
    } else if (
      !enabled_google &&
      values.wp_password &&
      values.new_wp_password &&
      values.new_wp_password2
    ) {
      setActive(true)
    } else {
      setActive(false)
    }
  }, [enabled_google, values])
  return (
    <>
      <Form
        onSubmit={handleSubmit}
        style={{ width: '360px', margin: '0 auto' }}
      >
        <CenterFlex
          flexDirection="column"
          borderRadius="8px"
          padding="15px 10px"
          style={{ position: 'relative' }}
        >
          <BetweenFlex padding="0 0 10px">
            <Text color={'#575e71'} style={{ textAlign: 'left' }}>
              旧资金密码
            </Text>
            <Text
              fontSize="12px"
              color="active"
              onClick={() => navigate('/user/reset_wp')}
            >
              {t('忘记密码？')}
            </Text>
          </BetweenFlex>
          <FormField
            label={t('旧资金密码')}
            placeholder={t('请输入旧资金密码')}
            name="wp_password"
            type="password"
            errors={errors}
            touched={touched}
            icon="wp_password"
          />
          <Text
            color={'#575e71'}
            style={{ margin: '10px', textAlign: 'left', width: '100%' }}
          >
            新资金密码
          </Text>
          <FormField
            label={t('资金密码')}
            placeholder={t('请输入新资金密码')}
            name="new_wp_password"
            type="password"
            errors={errors}
            touched={touched}
            icon="wp_password"
          />
          <Text
            color={'#575e71'}
            style={{ margin: '10px', textAlign: 'left', width: '100%' }}
          >
            确认新资金密码
          </Text>
          <FormField
            label={t('资金密码')}
            placeholder={t('请再次输入资金密码')}
            name="new_wp_password2"
            type="password"
            errors={errors}
            touched={touched}
            icon="wp_password"
          />
          {enabled_google && (
            <>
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
              fontSize="14px"
              fontWeight="bold"
              type="submit"
              disabled={!active}
              bg={!active ? '#c5cee0' : 'active'}
            >
              {t('确认')}
            </Button>
          </CenterFlex>
        </CenterFlex>
        <HelpServer mt="10px" />
      </Form>
    </>
  )
}
const UpdateWp = ({ onSuccess }) => {
  const Component = withForm({
    initialValues: {
      wp_password: '',
      new_wp_password: '',
      new_wp_password2: ''
    },
    validationSchema: updateWpPassSchema,
    next: 'updateWpPass',
    onSuccess: ({ data }) => {
      Toast.success(data?.message, 2)
      onSuccess && onSuccess()
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(UpdateWpForm)
  return <Component />
}
export default () => {
  const { wp_confirmed } = useSelector(state => state.user)
  // const title = wp_confirmed ? t('修改资金密码') : t('设置资金密码')
  const Component = wp_confirmed ? UpdateWp : SetWp
  return (
    <Layout>
      <TitleTop title={'重置资金密码'} />
      <Component
        onSuccess={() => {
          navigate('/user/safety', { replace: true })
        }}
      />
    </Layout>
  )
}
