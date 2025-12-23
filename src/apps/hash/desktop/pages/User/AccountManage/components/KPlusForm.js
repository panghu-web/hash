import React from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import { useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { CenterFlex, StartFlex, Text, Button, Img } from 'components/El'
import { bindKPlusCardSchema } from 'schema/user'
import FormField from 'components/FormField'
import HelpServer from 'components/HelpServer'
import { AccountTypeField } from './CommonForm'
import { withForm } from 'components/ChangePassword'
import { formatName } from 'utils'

const NameText = styled(StartFlex)`
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 40px;
  font-size: 12px;
  color: #999;
  text-indent: 30px;
  border-radius: 8px;
  border: 1px solid #e7ebf9;
  background-color: #f6f9fe;
`

const BindFormContent = ({
  setStep,
  handleSubmit,
  setFieldValue,
  values,
  errors,
  touched,
  ...props
}) => {
  const { t } = useTranslation()
  const { real_name = '', two_factor_auth } = useSelector(
    state => state.user
  )
  const enabled_google = two_factor_auth?.enabled_google || false
  const active = enabled_google
    ? Boolean(values.real_name) &&
      Boolean(values.wp_password) &&
      Boolean(values.google_code)
    : Boolean(values.real_name) && Boolean(values.wp_password)
  return (
    <Form onSubmit={handleSubmit} style={{ width: '361px', margin: '0 auto' }}>
      <CenterFlex flexDirection="column">
        <AccountTypeField value="K-Plus钱包" type="kkpay" />
        <CenterFlex height="auto" style={{ position: 'relative' }}>
          <FormField
            label={t('真实姓名')}
            placeholder={t('请输入真实姓名')}
            name="real_name"
            type="text"
            errors={errors}
            touched={touched}
            icon="username"
            disabled={Boolean(real_name)}
          />
          {Boolean(real_name) && (
            <NameText>
              <Img
                src={require('assets/form/username.png')}
                width="12px"
                height="auto"
                style={{
                  position: 'absolute',
                  top: '12px',
                  left: '10px'
                }}
              />
              {formatName(real_name)}
            </NameText>
          )}
        </CenterFlex>
        <CenterFlex height="auto" style={{ position: 'relative' }}>
          <FormField
            label={t('资金密码')}
            placeholder={t('请输入资金密码')}
            name="wp_password"
            type="password"
            errors={errors}
            touched={touched}
            icon="wp_password"
          />
          <Text
            fontSize="12px"
            color="active"
            style={{
              position: 'absolute',
              right: '20px',
              top: '14px',
              zIndex: 2
            }}
            onClick={() => navigate('/change_password')}
          >
            {t('忘记密码？')}
          </Text>
        </CenterFlex>
        {enabled_google && (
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
            {t('获取K-Plus钱包')}
          </Button>
        </CenterFlex>
        <Text mt="10px" color="#ff3636" fontSize="12px" lineHeight="20px">
          {t('温馨提示：为了您的资金安全，请确保您姓名真实有效。')}
        </Text>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Form>
  )
}
const BindForm = ({ onSuccess, item }) => {
  //   const dispatch = useDispatch()
  const { real_name = '', two_factor_auth } = useSelector(
    state => state.user
  )
  const enabled_google = two_factor_auth?.enabled_google || false
  const initialValues = {
    real_name: real_name || '',
    type: item.name || '',
    alias: item.alias || '',
    wp_password: ''
  }
  if (enabled_google) {
    initialValues.google_code = ''
  }
  const Component = withForm({
    initialValues: initialValues,
    validationSchema: bindKPlusCardSchema(enabled_google),
    next: 'addCard',
    onSuccess: ({ values }) => {
      onSuccess && onSuccess(item.name)
      Toast.success('绑定成功', 1.5)
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message || '绑定失败')
    }
  })(BindFormContent)
  return <Component />
}
export default props => {
  return <BindForm {...props} />
}
