import React from 'react'
import styled from 'styled-components'
import { navigate, useLocation } from '@reach/router'
import { useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { Header } from 'components/Header'
import { CenterFlex, StartFlex, Img, Text, Button } from 'components/El'
import withUnBindingAddress from 'hoc/withUnBindingAddress'
import FormField from 'components/FormField'
import HelpServer from 'components/HelpServer'
import { bindAddressSchema } from 'schema/user'
import { setShowModal } from 'slices/ui'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 60px 10px;
  overflow: hidden;
  background: #f6f9fe;
`

//绑定trc20地址
const BindAddressForm = ({
  setStep,
  handleSubmit,
  setFieldValue,
  values,
  errors,
  touched,
  isNewRegisterAndNoAddress,
  ...props
}) => {
  const { t } = useTranslation()
  const active = Boolean(values.address)
  // ? Boolean(values.address)
  // : Boolean(values.address) && Boolean(values.wp_password)
  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        boxShadow="0 0 12px 0 #cfdff0"
        borderRadius="8px"
        padding="15px 10px"
      >
        <StartFlex
          height="40px"
          borderRadius="8px"
          bg="#fff"
          border="1px solid #e7ebf9"
          padding="0 10px"
          mb="20px"
        >
          <Img
            src={require('assets/currency/TRX.png')}
            width="14px"
            height="auto"
          />
          <Text color="#575e71" fontSize="14px" ml="5px">
            TRC20{t('协议')}
          </Text>
        </StartFlex>
        <CenterFlex height="auto" style={{ position: 'relative' }}>
          <FormField
            label={t('TRC20地址')}
            placeholder={t('请输入TRC20地址4')}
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
                zIndex: 1
              }}
            >
              {t('粘贴')}
            </CenterFlex>
          )}
        </CenterFlex>
        {/* {!isNewRegisterAndNoAddress && (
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
        <Text mt="10px" color="#575e71" fontSize="12px" lineHeight="20px">
          {t('温馨提示：为了您的资金安全，请确保您添加的地址是')}
          <Text color="#ff3636" fontSize="12px" lineHeight="20px">
            {t('去中心化钱包地址')}（Tron）
          </Text>
          <Text color="#575e71" fontSize="12px" lineHeight="20px">
            ，{t('且与所选协议一致，否则您将会丢失这笔资金')}
          </Text>
          。
        </Text>
      </CenterFlex>
      <HelpServer mt="10px" />
    </Form>
  )
}
const BindAddress = ({ onSuccess, address, isNewRegisterAndNoAddress }) => {
  const dispatch = useDispatch()
  const Component = withUnBindingAddress({
    initialValues: {
      // ...(isNewRegisterAndNoAddress ? {} : { wp_password: '' }),
      address: address || ''
    },
    validationSchema: bindAddressSchema,
    next: 'bindAddress',
    onSuccess: ({ values }) => {
      dispatch(
        setShowModal({
          type: 'UnBindingAddress',
          extra: { entrance: 'mine', values: values }
        })
      )
    },
    onError: ({ error }) => {
      if (error?.code === 40039) {
        dispatch(
          setShowModal({
            type: 'Code40039Modal'
          })
        )
      } else if (error?.code === 40038) {
        dispatch(
          setShowModal({
            type: 'Code40038Modal'
          })
        )
      } else {
        error && Toast.fail(error.message, 2)
      }
    }
  })(BindAddressForm)
  return <Component isNewRegisterAndNoAddress={isNewRegisterAndNoAddress} />
}
export default () => {
  const { t } = useTranslation()
  const title = t('绑定TRC20地址')
  const Component = BindAddress
  const location = useLocation()
  const address = location?.state?.address || ''
  const isNewRegisterAndNoAddress =
    location?.state?.isNewRegisterAndNoAddress || false
  return (
    <Layout>
      <Header
        title={title}
        right={<CenterFlex width="20px" />}
        // handleClick={() => {
        //   navigate('/user/safety')
        // }}
      />
      <Component
        address={address}
        isNewRegisterAndNoAddress={isNewRegisterAndNoAddress}
        onSuccess={() => {
          navigate('/user/address_bound')
        }}
      />
    </Layout>
  )
}
