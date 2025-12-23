import React, { useState } from 'react'
import styled from 'styled-components'
import { Form } from 'formik'
import { navigate } from '@reach/router'
import { withRegisterForm } from 'components/Form/Register'
import { RegisterSchema } from 'schema/register'
import CenterFlex, { BetweenFlex, StartFlex } from '../components/Flex'
import { CommonSpan } from '../components/Text'
import Button from '../components/Button'
import { Header, FormField, Logo } from './Login'
import * as queryString from 'query-string'
import MessageModel from '../components/model/MessageModel'
import { useTranslation } from 'react-i18next'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: #4080ff;
`

const AddressExist = ({ hideClick, ...props }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex flexDirection="column">
      <CommonSpan fontSize="12px" color="#555" lineHeight="20px">
        {t('TRC20钱包地址已存在！')}
      </CommonSpan>
      <BetweenFlex
        height="40px"
        mt="10px"
        style={{ borderTop: '1px solid rgba(234, 241, 255, 1)' }}
      >
        <CenterFlex
          flex="1"
          style={{ borderRight: '1px solid rgba(234, 241, 255, 1)' }}
          onClick={() => {
            hideClick && hideClick()
            startLogin()
          }}
        >
          <CommonSpan fontSize="12px" color="active">
            {t('去登录')}
          </CommonSpan>
        </CenterFlex>
        <CenterFlex
          flex="1"
          onClick={() => {
            hideClick && hideClick()
            navigate('/change_password')
          }}
        >
          <CommonSpan fontSize="12px" color="active">
            {t('找回密码')}
          </CommonSpan>
        </CenterFlex>
      </BetweenFlex>
    </CenterFlex>
  )
}

export default () => {
  const { t } = useTranslation()
  const { pid } = queryString.parse(window.location.search)
  const [exist, setExist] = useState(false)
  const RegisterContent = withRegisterForm({
    initialValues: {
      username: '',
      password: '',
      address: '',
      email: '',
      agent_code: pid || ''
    },
    validationSchema: RegisterSchema,
    next: 'register',
    onError: ({ error, dispatch }) => {
      if ('此地址已经存在' === error.message) {
        setExist(true)
      }
    },
    onSuccess: ({ props }) => {
      navigate('/')
    }
  })(({ handleSubmit, values, errors, ...props }) => {
    return (
      <Form onSubmit={handleSubmit}>
        <MessageModel
          mask={exist}
          model={exist}
          title={t('提示')}
          buttonShow={false}
          Contents={AddressExist}
          hideMaskClick={() => {
            setExist(false)
          }}
          hideClick={() => {
            setExist(false)
          }}
          style={{
            width: '80%',
            height: 'auto',
            background: '#fff'
          }}
        />
        <StartFlex
          flexDirection="column"
          bg="#fff"
          borderRadius="8px"
          padding="10px"
          mt="20px"
          style={{ alignItems: 'flex-start' }}
        >
          <CommonSpan
            color="#333"
            fontSize="24px"
            fontWeight="bold"
            textAlign="center"
            width="100%"
          >
            {t('创建一个账户')}
          </CommonSpan>
          <FormField
            label={t('账户')}
            placeholder={t('请输入用户名')}
            name="username"
            type="text"
          />
          <FormField
            label={t('密码')}
            placeholder={t('请输入密码')}
            name="password"
            type="password"
          />
          <FormField
            label={t('确认密码')}
            placeholder={t('请再次输入密码')}
            name="password1"
            type="password"
          />
          <FormField
            label={t('TRC20钱包')}
            placeholder={t('请输入TRC20钱包地址')}
            name="address"
            type="text"
          />
          <FormField
            label={t('邮箱')}
            placeholder={t('请输入邮箱（选填）')}
            name="email"
            type="text"
            tips={t('（可用于找回密码）')}
          />
          <CenterFlex bg="active" height="40px" borderRadius="20px" mt="20px">
            <Button
              color="white"
              width="100%"
              height="100%"
              fontSize="14px"
              fontWeight="bold"
              type="submit"
            >
              {t('注册')}
            </Button>
          </CenterFlex>
          <CenterFlex height="40px" mt="10px">
            <CommonSpan
              color="active"
              height="40px"
              lineHeight="40px"
              fontSize="14px"
              fontWeight="bold"
              onClick={() => {
                startLogin()
              }}
            >
              {t('登录')}
            </CommonSpan>
          </CenterFlex>
        </StartFlex>
      </Form>
    )
  })
  return (
    <Layout>
      <Header title={t('注册')} />
      <Logo />
      <RegisterContent />
    </Layout>
  )
}
