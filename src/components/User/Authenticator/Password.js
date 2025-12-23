import React, { useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
// import * as queryString from 'query-string'
// import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { navigate, useLocation } from '@reach/router'
// import withField from 'hoc/withField'
import {
  BetweenFlex,
  Button,
  CenterFlex,
  ColumnFlex,
  StartFlex,
  Text
} from 'components/El'
import withSecurity from 'hoc/withSecurity'
// import { setLocalCache, getLocalCache, removeLocalCache } from 'utils'

import FormField from 'components/FormField'
import { useDispatch } from 'react-redux'
import { logout } from 'slices/user'
import { Header } from 'components/Header'
import { FormFooter } from 'components/Footer'
import IconFont from 'components/IconFont'

const Layout = styled.div`
  position: relative;
  box-sizing: border-box;
  width: 100%;
  padding: 44px 15px 60px;
  overflow: hidden;
`

const FormUi = ({
  loading,
  handleSubmit,
  setFieldValue,
  errors,
  touched,
  renderTabs,
  values,
  currentTab,
  isActived,
  ...props
}) => {
  const { t } = useTranslation()

  return (
    <Form
      onSubmit={handleSubmit}
      style={{ width: '100%', height: '100%', position: 'relative' }}
    >
      <ColumnFlex
        justifyContent="flex-start"
        flexDirection="column"
        borderRadius="8px"
        padding="0 15px 15px 15px"
        height="auto"
      >
        <BetweenFlex height="auto" color="#333" fontSize="12px">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('旧登录密码')}
          </Text>
          <Text
            lineHeight="30px"
            color="active"
            fontSize="14px"
            onClick={() => {
              navigate('/user/find_back_password')
            }}
          >
            {t('忘记密码')}
          </Text>
        </BetweenFlex>
        <FormField
          label={t('旧密码')}
          placeholder={t('请输入旧密码')}
          name="password"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <BetweenFlex height="auto" color="#333" fontSize="12px">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('新登录密码')}
          </Text>
        </BetweenFlex>
        <FormField
          label={t('新密码')}
          placeholder={t('请输入新密码')}
          name="new_password"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <BetweenFlex height="auto" color="#333" fontSize="12px">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('确认新登录密码')}
          </Text>
        </BetweenFlex>
        <FormField
          label={t('确认新密码')}
          placeholder={t('请输入确认新密码')}
          name="new_password2"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        {renderTabs({
          customStyle: {
            margin: '10px 0'
          }
        })}

        <FormFooter
          onSubmit={handleSubmit}
          loading={loading}
          isActived={isActived}
        />
      </ColumnFlex>
    </Form>
  )
}

const FormComponent = ({ type, t, setStep }) => {
  const pageList = useMemo(() => {
    return {
      bind: {
        next: 'updatePassword',
        component: FormUi
      }
    }
  }, [])
  const currentPage = pageList[type]
  const EnhancedForm = withSecurity({
    next: currentPage.next,
    isControlTab: true,
    enableFormCache: true,
    onSuccess: ({ data }) => {
      setStep(1)
      Toast.success('修改成功')
    },
    onError: ({ error }) => {
      if (error) {
        error && Toast.fail(error.message, 2)
      }
    }
  })(currentPage.component)

  return useMemo(() => {
    return <EnhancedForm />
  }, [])
}

const Success = ({ t, dispatch }) => {
  return (
    <ColumnFlex
      flexDirection="column"
      alignItems="center"
      mt="20%"
      width="50%"
      style={{
        gap: '30px'
      }}
    >
      <Text>重置成功,请重新登录</Text>
      <CenterFlex height="40px">
        <Button
          color="white"
          width="100%"
          height="100%"
          fontSize="14px"
          fontWeight="bold"
          type="submit"
          onClick={() => {
            dispatch(logout()).catch(console.warn)
          }}
          bg={'active'}
        >
          <CenterFlex
            style={{
              fontSize: '14px',
              color: 'white'
            }}
          >
            {t('确认')}
          </CenterFlex>
        </Button>
      </CenterFlex>
    </ColumnFlex>
  )
}
const SecurityForm = () => {
  const { state = {} } = useLocation()
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { type = 'bind' } = state || {}
  const [step, setStep] = useState(0)
  useEffect(() => {
    return () => {
      setStep(0)
    }
  }, [])
  return (
    <Layout>
      <Header
        title={t('修改登录密码')}
        bgc={'white'}
        textColor={'#333'}
        left={
          step === 1 ? (
            <StartFlex
              width="15%"
              alignItems="center"
              onClick={() => {
                dispatch(logout()).catch(console.warn)
              }}
            >
              <IconFont
                className="icon-fanhui"
                style={{ fontSize: '14px', marginLeft: '10px' }}
                color={'#333'}
                active={true}
              />
            </StartFlex>
          ) : (
            <></>
          )
        }
        right={<></>}
      />
      <CenterFlex
        margin="0 auto"
        maxWidth="500px"
        borderRadius="8px"
        flexDirection="column"
      >
        {step === 0 && <FormComponent type={type} t={t} setStep={setStep} />}
        {step === 1 && <Success t={t} dispatch={dispatch} />}
      </CenterFlex>
    </Layout>
  )
}
export default SecurityForm
