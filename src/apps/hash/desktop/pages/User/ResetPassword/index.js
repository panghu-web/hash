import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import * as queryString from 'query-string'
import { navigate } from '@reach/router'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { Form } from 'formik'
import { CenterFlex, Button, Text } from 'components/El'
import HelpServer from 'components/HelpServer'
import FormField from 'components/FormField'
import { Success, withForm } from 'components/ChangePassword'
import { Header } from 'components/Header'
import { deleteDomainCookies } from 'utils'
import { logout } from 'slices/user'
import { transferResetSchema, emailConfirmedResetSchema } from 'schema/user'
import useStartBehavior from 'hooks/useStartBehavior'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 60px 10px;
  overflow: hidden;
  background: #f6f9fe;
`
//转账验证修改密码
const TransferResetForm = ({
  setStep,
  handleSubmit,
  values,
  errors,
  touched,
  ...props
}) => {
  const { t } = useTranslation()
  const [active, setActive] = useState(false)
  useEffect(() => {
    if (values.old_password && values.new_password && values.new_password1) {
      setActive(true)
    } else {
      setActive(false)
    }
  }, [values])
  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        borderRadius="8px"
        boxShadow="0 0 12px 0 #cfdff0"
        padding="15px 10px"
        style={{ position: 'relative' }}
      >
        <Text
          fontSize="12px"
          color="active"
          style={{
            position: 'absolute',
            right: '26px',
            top: '27px',
            zIndex: 10
          }}
          onClick={() => navigate('/change_password')}
        >
          {t('忘记密码？')}
        </Text>
        <FormField
          label={t('原始密码')}
          placeholder={t('请输入账号')}
          name="old_password"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <FormField
          label={t('新密码')}
          placeholder={t('请输入新密码')}
          name="new_password"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <FormField
          label={t('确认密码')}
          placeholder={t('请再次输入新密码')}
          name="new_password1"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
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
            {t('确定')}
          </Button>
        </CenterFlex>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Form>
  )
}
const TransferReset = ({ v_code, onSuccess }) => {
  const Component = withForm({
    initialValues: {
      v_code,
      old_password: '',
      new_password: ''
    },
    validationSchema: transferResetSchema,
    next: 'resetPws',
    onSuccess: () => {
      onSuccess && onSuccess()
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(TransferResetForm)
  return <Component />
}
const EmailConfirmedResetForm = ({
  setStep,
  handleSubmit,
  values,
  errors,
  touched,
  ...props
}) => {
  const { t } = useTranslation()
  const [active, setActive] = useState(false)
  useEffect(() => {
    if (values.old_password && values.new_password && values.new_password1) {
      setActive(true)
    } else {
      setActive(false)
    }
  }, [values])
  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        borderRadius="8px"
        padding="15px 10px"
        boxShadow="0 0 12px 0 #cfdff0"
        style={{ position: 'relative' }}
      >
        <Text
          fontSize="12px"
          color="active"
          style={{
            position: 'absolute',
            right: '26px',
            top: '27px',
            zIndex: 10
          }}
          onClick={() => navigate('/change_password')}
        >
          {t('忘记密码？')}
        </Text>
        <FormField
          label={t('原始密码')}
          placeholder={t('请输入账号')}
          name="old_password"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <FormField
          label={t('新密码')}
          placeholder={t('请输入密码')}
          name="new_password"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <FormField
          label={t('确认密码')}
          placeholder={t('请再次输入新密码')}
          name="new_password1"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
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
            {t('确定')}
          </Button>
        </CenterFlex>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Form>
  )
}
const EmailConfirmedReset = ({ onSuccess }) => {
  const Component = withForm({
    initialValues: {
      old_password: '',
      new_password: ''
    },
    validationSchema: emailConfirmedResetSchema,
    next: 'resetPwsEmailConfirmed',
    onSuccess: () => {
      onSuccess && onSuccess()
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(EmailConfirmedResetForm)
  return <Component />
}
export default () => {
  const { vcode } = queryString.parse(window.location.search)
  const Component = vcode ? TransferReset : EmailConfirmedReset
  const [status, setStatus] = useState('form')
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { startLogin } = useStartBehavior()
  return (
    <Layout>
      <Header title={t('修改密码')} right={<CenterFlex width="20px" />} />
      {status === 'form' && (
        <Component
          v_code={vcode}
          onSuccess={() => {
            setStatus('success')
          }}
        />
      )}
      {status === 'success' && (
        <Success
          text="密码修改成功，请重新登录！"
          handleClick={() => {
            dispatch(logout())
              .then(() => {
                startLogin()
                deleteDomainCookies()
              })
              .catch(console.warn)
          }}
        />
      )}
    </Layout>
  )
}
