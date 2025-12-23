import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { Toast } from 'antd-mobile'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import FormField from 'components/FormField'
import CurrencyIcon from 'components/CurrencyIcon'
import HelpServer from 'components/HelpServer'
import { CenterFlex, StartFlex, Text, Button } from 'components/El'
import { bindCardSchema } from 'schema/user'
import { withForm } from 'components/ChangePassword'

const AddCardFormContent = ({
  item,
  handleSubmit,
  setFieldValue,
  values,
  errors,
  touched,
  ...props
}) => {
  const { t } = useTranslation()
  const { two_factor_auth } = useSelector(state => state.user)
  const enabled_google = two_factor_auth?.enabled_google || false
  const [active, setActive] = useState(false)
  useEffect(() => {
    const enabled = enabled_google
      ? values.wp_password && values.account && values.google_code
      : values.wp_password && values.account
    if (enabled) {
      setActive(true)
    } else {
      setActive(false)
    }
  }, [enabled_google, values])
  return (
    <Form onSubmit={handleSubmit} style={{ width: '361px', margin: '0 auto' }}>
      <CenterFlex flexDirection="column">
        <StartFlex
          height="40px"
          borderRadius="8px"
          bg="#fff"
          border="1px solid #e7ebf9"
          padding="0 10px"
          mb="20px"
        >
          <CurrencyIcon type={item.name} width="14px" height="auto" />
          <Text color="#575e71" fontSize="14px" ml="5px">
            {item.alias}
            {t('钱包')}
          </Text>
        </StartFlex>
        <CenterFlex height="auto" style={{ position: 'relative' }}>
          <FormField
            label={`${item.alias}${t('钱包')}`}
            placeholder={`${t('请输入')}${item.alias}${t('钱包地址')}`}
            name="account"
            type="text"
            errors={errors}
            touched={touched}
            icon="address"
          />
          {!values.account && (
            <CenterFlex
              width="auto"
              height="auto"
              fontSize="14px"
              color="active"
              onClick={() => {
                navigator.clipboard
                  .readText()
                  .then(v => {
                    setFieldValue('account', v)
                  })
                  .catch(v => {
                    Toast.fail('粘贴失败', 1.5)
                  })
              }}
              style={{
                position: 'absolute',
                right: '22px',
                top: '11px',
                zIndex: 1
              }}
            >
              {t('粘贴')}
            </CenterFlex>
          )}
        </CenterFlex>

        <CenterFlex height="auto" style={{ position: 'relative' }}>
          <FormField
            label={t('资金密码')}
            placeholder={t('请输入资金密码')}
            name="wp_password"
            type="password"
            errors={errors}
            style={{ fontSize: '12px' }}
            touched={touched}
            icon="wp_password"
          />
          <CenterFlex
            width="auto"
            height="auto"
            fontSize="14px"
            color="active"
            onClick={() => {
              navigate('/user/reset_wp')
            }}
            style={{
              position: 'absolute',
              right: '22px',
              top: '11px',
              zIndex: 1
            }}
          >
            {t('忘记密码')}?
          </CenterFlex>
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
            {t('确认')}
          </Button>
        </CenterFlex>
        <Text mt="10px" color="#ff8f9d" fontSize="12px" lineHeight="20px">
          {t(
            '温馨提示：为了您的资金安全，请确保您添加的地址与所选协议一致，否则您将会丢失这笔资金'
          )}
          。
        </Text>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Form>
  )
}

const AddCardForm = ({ item, onSuccess, account }) => {
  const { two_factor_auth } = useSelector(state => state.user)
  const enabled_google = two_factor_auth?.enabled_google || false
  const initialValues = {
    type: item.name,
    alias: item.alias,
    account: account || '',
    wp_password: ''
  }
  if (enabled_google) {
    initialValues.google_code = ''
  }
  const Component = withForm({
    initialValues: initialValues,
    validationSchema: bindCardSchema(enabled_google),
    next: 'addCard',
    onSuccess: ({ data }) => {
      Toast.success(data?.message, 2)
      onSuccess && onSuccess()
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message || '绑定失败')
    }
  })(AddCardFormContent)
  return <Component item={item} />
}

export default AddCardForm
