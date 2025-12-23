import React, { useState, useEffect, useCallback, useRef } from 'react'
import styled from 'styled-components'
import { Form } from 'formik'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { useSelector, useDispatch } from 'react-redux'
import { withForm } from 'components/ChangePassword'
import FormField from 'components/FormField'
import { CenterFlex, Text, Button, Img } from 'components/El'
import { AccountTypeField } from './CommonForm'
import { fetchBopayInfo } from 'slices/recharge'
import { withSecurityGoogleAndwpSchema } from 'schema/cashier'
import { getCards } from 'slices/cards'
import { TENANT_ID } from 'constants.js'

const IMAGES = {
  v6: require('assets/activationLoading/v6.gif'),
  laochen: require('assets/activationLoading/laochen.gif'),
  g8: require('assets/activationLoading/g8.gif'),
  m8: require('assets/activationLoading/m8.gif'),
  m9: require('assets/activationLoading/m9.gif')
}

const useActivationBopay = ({ onFinished, onFail }) => {
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(false)
  const { bopayData } = useSelector(state => state.recharge)
  const pollRef = useRef(null)

  // useEffect(() => {
  //   dispatch(fetchPostBopayBuyUrl()).catch(error => error && Toast.fail(error.message, 1.5))
  // }, [dispatch])

  const renewCards = useCallback(async () => {
    try {
      await dispatch(getCards())
      onFinished && onFinished()
      Toast.success('BOAPY钱包注册成功', 1.5)
    } catch (error) {
      error && Toast.fail(error.message, 1.5)
    }
  }, [dispatch, onFinished])

  useEffect(() => {
    if (bopayData.address && loading) {
      renewCards()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bopayData.address])

  const pollTick = useCallback(async () => {
    try {
      const res = await dispatch(fetchBopayInfo())
      return res?.address || ''
    } catch (error) {
      return ''
    }
  }, [dispatch])
  const polling = useCallback(async() => {
    await pollTick()
    pollRef.current = setTimeout(async() => {
      const address = await pollTick()
      if (!Boolean(address)) {
        setLoading(false)
        onFail && onFail()
      }
    }, 2000)
  }, [pollTick, onFail])
  const handleActivationBopay = useCallback(({ data }) => {
    if (loading) return
    if (!bopayData.url && !data.url) return
    setLoading(true)
    polling()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bopayData.url, loading])

  useEffect(() => {
    return () => {
      clearTimeout(pollRef.current)
      pollRef.current = null
    }
  }, [])

  return {
    loading,
    bopayData,
    setLoading,
    handleActivationBopay
  }
}
const IframeWindow = styled.iframe`
  border: 0;
  min-width: 100%;
  min-height: 100%;
  height: auto;
  opacity: 0;
  position: absolute;
  top: 0;
  left: 0;
`
const ActivationBoPayLoading = ({ url }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      bg="#fff"
      style={{
        position: 'fixed',
        top: 0,
        zIndex: 199,
        left: '50%',
        transform: 'translateX(-50%)'
      }}
    >
      <CenterFlex height="auto" flexDirection="column">
        <Img src={IMAGES[TENANT_ID]} width="15%" height="auto" />
        <Text color="#575e71" fontSize="14px" mt="10px">
          {t('请稍后')}...
        </Text>
      </CenterFlex>
      <IframeWindow src={url} frameBorder="0" allowFullScreen={true} />
    </CenterFlex>
  )
}
const ActivationBoPayForm = ({
  item,
  handleSubmit,
  setFieldValue,
  values,
  errors,
  touched,
  activationLoading
}) => {
  const { t } = useTranslation()
  const { two_factor_auth } = useSelector(state => state.user)
  const enabled_google = two_factor_auth?.enabled_google || false
  const active = enabled_google
    ? Boolean(values.wp_password) && Boolean(values.google_code)
    : Boolean(values.wp_password)
  const { bopayData } = useSelector(state => state.recharge)
  return (
    <Form onSubmit={handleSubmit} style={{ width: '361px', margin: '0 auto' }}>
      <CenterFlex flexDirection="column">
        <AccountTypeField value={`${item.alias}钱包`} type={item.name} />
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
            // onClick={handleActivationBopay}
          >
            {t('生成账号')}
          </Button>
        </CenterFlex>
        <Text mt="10px" color="#ff8f9d" fontSize="12px" lineHeight="20px">
          {t('温馨提示：为了您的资金安全，我们将为您生成专属于您的BOPAY账号')}。
        </Text>
      </CenterFlex>
      {activationLoading && <ActivationBoPayLoading url={bopayData.url} />}
    </Form>
  )
}

const ActivationBoPay = props => {
  //   const dispatch = useDispatch()
  const { two_factor_auth } = useSelector(state => state.user)
  const { onSuccess, item } = props
  const [activationLoading, setActivationLoading] = useState(false)
  const { handleActivationBopay } = useActivationBopay({
    onFinished: () => {
      onSuccess && onSuccess(item.name)
      setActivationLoading(false)
      Toast.success('绑定成功', 1.5)
    },
    onFail: () => {
      setActivationLoading(false)
      Toast.fail('注册失败，请重试', 1.5)
    }
  })
  const enabled_google = two_factor_auth?.enabled_google || false
  const initialValues = {
    wp_password: ''
  }
  if (enabled_google) {
    initialValues.google_code = ''
  }

  const Component = withForm({
    initialValues: initialValues,
    validationSchema: withSecurityGoogleAndwpSchema(enabled_google),
    next: 'fetchPostBopayBuyUrl',
    disabledPropsOnSuccess: true,
    onSuccess: ({ data, values }) => {
      setActivationLoading(true)
      setTimeout(() => {
        handleActivationBopay({data, values})
      }, 3000)
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(ActivationBoPayForm)
  return <Component activationLoading={activationLoading} {...props} />
}
export default props => {
  return <ActivationBoPay {...props} />
}

// export default ActivationBoPay
