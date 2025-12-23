import React, { useState } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { Form } from 'formik'
import { useTranslation } from 'react-i18next'
import { FormHeader } from 'components/Header'
import FormField from 'components/FormField'
import HelpServer from 'components/HelpServer'
import { CenterFlex, Button, StartFlex, Text } from 'components/El'
import VerifySecuritySuccess from './components/VerifySecuritySuccess'
import ResetPwdSuccess from './components/ResetPwdSuccess'
import {
  addressSchema,
  verifySecuritySchema,
  updatePawSchema
} from 'schema/user'
import withForm from 'hoc/withForm'
import {
  forgotUsernameStep1,
  forgotUsernameStep2,
  forgotUsernameStep3
} from 'slices/user'
import { SecurityField } from 'components/Security'
import { useSelector } from 'react-redux'
import { ListLoading } from 'components/Loading'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: #f6f9fe;
`

const VerifyAddressFormUi = ({
  setExtra,
  setVisible,
  handleSubmit,
  setFieldValue,
  values,
  errors,
  touched,
  ...props
}) => {
  const { t } = useTranslation()
  const active = Boolean(values.address)
  const { loading } = useSelector(state => state.user)
  return (
    <Form
      onSubmit={handleSubmit}
      style={{ width: '96%', position: 'relative' }}
    >
      {loading && <ListLoading />}
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        boxShadow="0 0 12px 0 #cfdff0"
        borderRadius="8px"
        padding="15px 10px"
      >
        <CenterFlex height="auto" style={{ position: 'relative' }}>
          <FormField
            label={t('TRC20地址')}
            placeholder={t('请输入TRC20地址')}
            name="address"
            type="text"
            errors={errors}
            touched={touched}
            icon="address"
          />
          {!values.address && (
            <CenterFlex
              width="auto"
              height="auto"
              fontSize="14px"
              color="active"
              onClick={() => {
                navigator.clipboard
                  .readText()
                  .then(v => {
                    setFieldValue('address', v)
                  })
                  .catch(v => {
                    Toast.fail('粘贴失败', 1.5)
                  })
              }}
              style={{
                position: 'absolute',
                right: '22px',
                top: '11px',
                cursor: 'pointer',
                zIndex: 1
              }}
            >
              {t('粘贴')}
            </CenterFlex>
          )}
        </CenterFlex>
        <CenterFlex bg="active" height="40px" borderRadius="8px">
          <Button
            color="white"
            width="100%"
            height="100%"
            fontSize="14px"
            type="submit"
            fontWeight="bold"
            bg={!active ? '#c5cee0' : 'active'}
            disabled={!active}
          >
            {t('确定')}
          </Button>
        </CenterFlex>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Form>
  )
}

const VerifyAddress = ({ setStep, setEta }) => {
  const Component = withForm({
    initialValues: {
      address: ''
    },
    validationSchema: addressSchema,
    action: forgotUsernameStep1,
    onReady: () => {},
    onSuccess: ({ values, data, ...props }) => {
      setEta(o => ({ ...o, ...values, ...data }))
      setStep('VerifySecurity')
    },
    onError: ({ error }) => {
      Toast.fail(error?.message, 2)
    }
  })(VerifyAddressFormUi)
  return <Component />
}

const VerifySecurityFormUi = ({
  setExtra,
  setVisible,
  handleSubmit,
  setFieldValue,
  values,
  errors,
  touched,
  eta,
  ...props
}) => {
  const { t } = useTranslation()
  const active = Boolean(values.security_code) && Boolean(values.wp_password)
  const { loading } = useSelector(state => state.user)
  return (
    <Form
      onSubmit={handleSubmit}
      style={{ width: '96%', position: 'relative' }}
    >
      {loading && <ListLoading />}
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        boxShadow="0 0 12px 0 #cfdff0"
        borderRadius="8px"
        padding="15px 10px"
      >
        <SecurityField
          values={values}
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
          _security_question={eta?.security_question}
          _security_reminder={eta?.security_reminder}
        />
        <StartFlex height="auto">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('资金密码')}
          </Text>
        </StartFlex>
        <FormField
          label={t('资金密码')}
          placeholder={t('请输入资金密码')}
          name="wp_password"
          type="password"
          errors={errors}
          touched={touched}
          icon={null}
          style={{
            padding: '0 15px'
          }}
        />
        <CenterFlex bg="active" height="40px" borderRadius="8px">
          <Button
            color="white"
            width="100%"
            height="100%"
            fontSize="14px"
            type="submit"
            fontWeight="bold"
            bg={!active ? '#c5cee0' : 'active'}
            disabled={!active}
          >
            {t('确定')}
          </Button>
        </CenterFlex>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Form>
  )
}
const VerifySecurity = ({ setStep, eta, setEta, setVisible }) => {
  const Component = withForm({
    initialValues: {
      security_question: eta?.security_question || '',
      security_code: '',
      address: eta?.address,
      wp_password: ''
    },
    validationSchema: verifySecuritySchema,
    action: forgotUsernameStep2,
    onReady: () => {},
    onSuccess: ({ values, data, ...props }) => {
      setEta(o => ({ ...o, ...values, ...data }))
      setVisible(true)
    },
    onError: ({ error }) => {
      Toast.fail(error?.message, 2)
    }
  })(VerifySecurityFormUi)
  return <Component eta={eta} />
}

const ResetPwdFormUi = ({
  setExtra,
  setVisible,
  handleSubmit,
  setFieldValue,
  values,
  errors,
  touched,
  eta,
  ...props
}) => {
  const { t } = useTranslation()
  const active = Boolean(values.new_password) && Boolean(values.new_password2)
  const { loading } = useSelector(state => state.user)
  return (
    <Form
      onSubmit={handleSubmit}
      style={{ width: '96%', position: 'relative' }}
    >
      {loading && <ListLoading />}
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        boxShadow="0 0 12px 0 #cfdff0"
        borderRadius="8px"
        padding="15px 10px"
      >
        <FormField
          label={t('登录密码')}
          placeholder={t('请输入新的密码')}
          name="new_password"
          type="password"
          errors={errors}
          touched={touched}
          icon={'password'}
        />

        <FormField
          label={t('确认密码')}
          placeholder={t('请再次输入密码')}
          name="new_password2"
          type="password"
          errors={errors}
          touched={touched}
          icon={'password'}
        />
        <CenterFlex bg="active" height="40px" borderRadius="8px">
          <Button
            color="white"
            width="100%"
            height="100%"
            fontSize="14px"
            type="submit"
            fontWeight="bold"
            bg={!active ? '#c5cee0' : 'active'}
            style={{
              cursor: 'pointer'
            }}
            disabled={!active}
          >
            {t('确定')}
          </Button>
        </CenterFlex>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Form>
  )
}
const ResetPwd = ({ eta, setResetSucVisible }) => {
  const Component = withForm({
    initialValues: {
      security_key: eta?.security_key,
      address: eta?.address,
      new_password: '',
      new_password2: ''
    },
    validationSchema: updatePawSchema,
    action: forgotUsernameStep3,
    onReady: () => {},
    onSuccess: ({ values, data, ...props }) => {
      setResetSucVisible(true)
    },
    onError: ({ error }) => {
      Toast.fail(error?.message, 2)
    }
  })(ResetPwdFormUi)
  return <Component eta={eta} />
}

const maps = {
  VerifyAddress,
  VerifySecurity,
  ResetPwd
}

export const SecurityRetrieveAccountContent = props => {
  const [step, setStep] = useState('VerifyAddress')
  const [visible, setVisible] = useState(false)
  const [resetSucVisible, setResetSucVisible] = useState(false)
  const [eta, setEta] = useState({})
  const Component = maps[step]
  return (
    <>
      <Component
        {...props}
        setStep={setStep}
        setVisible={setVisible}
        eta={eta}
        setEta={setEta}
        resetSucVisible={resetSucVisible}
        setResetSucVisible={setResetSucVisible}
      />
      <VerifySecuritySuccess
        extra={{ ...eta, setStep }}
        visible={visible}
        setVisible={setVisible}
        setResetSucVisible={setResetSucVisible}
        outerProps={props}
      />
      <ResetPwdSuccess
        extra={{ ...eta, setStep, setEta }}
        visible={resetSucVisible}
        setVisible={setResetSucVisible}
        setResetSucVisible={setResetSucVisible}
        outerProps={props}
      />
    </>
  )
}

export default () => {
  const { t } = useTranslation()

  return (
    <Layout>
      <FormHeader title={t('找回账号')} />
      <SecurityRetrieveAccountContent />
    </Layout>
  )
}
