/*
 * Copyright (c) 2025.
 * Author: ph
 * Team: front engineer
 * License: private
 *
 */
/**
 * @description 校验手机号/邮箱号 统一校验 不同表单可互相切换 预留后续可自定义
 * @param {}
 * @returns {}
 */
/* eslint-disable no-restricted-globals */
import React, { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Text, Button } from 'components/El'
import styled from 'styled-components'
import { Form } from 'formik'
import { FadingCircle } from 'styled-spinkit'
import { useDispatch } from 'react-redux'
import withLogin from 'hoc/withLogin'
import useService from 'hooks/useService'
import { ConfirmLogin } from './Login'
const SubmitButton = styled(Button).attrs({ type: 'submit' })`
  width: 100%;
  height: 100%;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${p => p.theme.colors.active};
  ${p =>
    !p.active &&
    `
    background:#c5cee0;
  `}
`

// 登录
const LoginContent = withLogin(props => {
  const { activeTab, hideClick, loginType } = props
  const FieldItem = loginType[activeTab]
  // 只取出 initialValues，不要每次都 new
  const initialValues = FieldItem.initialValues

  return {
    ...FieldItem,
    initialValues, // 这里 initialValues 是稳定的
    onSuccess: (...args) => {
      FieldItem.onSuccess && FieldItem.onSuccess(...args)
      hideClick && hideClick()
    },
    onError: (...args) => {
      FieldItem.onError && FieldItem.onError(...args)
    }
  }
})(
  ({
    handleSubmit,
    setFieldValue,
    setConfirmTab,
    setActiveTab,
    values,
    errors,
    touched,
    isSubmitting,
    loading,
    activeTab,
    dispatch,
    hideClick,
    form,
    loginType,
    ...props
  }) => {
    const { t } = useTranslation()
    const [active, setActive] = useState(false)
    const { handleOpenServiceModel } = useService()

    const FormUi = useMemo(() => {
      const CurrentForm = loginType[activeTab].form

      return (
        <Form
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            width: '100%'
          }}
          onSubmit={handleSubmit}
        >
          <CurrentForm
            t={t}
            errors={errors}
            touched={touched}
            isSubmitting={isSubmitting}
            loading={loading}
            active={active}
            values={values}
            setFieldValue={setFieldValue}
            setActiveTab={setActiveTab}
            setConfirmTab={setConfirmTab}
            {...props}
          />
          {activeTab !== 'success' && (
            <>
              <CenterFlex
                style={{
                  gap: '10px'
                }}
              >
                <Button
                  disabled={isSubmitting}
                  active={active}
                  background="#e1f1ff"
                  color="active"
                  style={{ height: '40px' }}
                  onClick={() => handleOpenServiceModel()}
                >
                  <>
                    <Text fontSize="14px" color={'active'}>
                      {t('联系客服')}
                    </Text>
                  </>
                </Button>
                <SubmitButton
                  disabled={isSubmitting || Object.keys(errors).length > 0}
                  active={active}
                  style={{ height: '40px' }}
                >
                  {loading ? (
                    <>
                      <CenterFlex width="18px" height="18px">
                        <FadingCircle size={16} color={'white'} />
                      </CenterFlex>
                      <Text fontSize="14px" color="white" ml="5px">
                        {t('确定中')}
                        {t('请稍后')}...
                      </Text>
                    </>
                  ) : (
                    <Text fontSize="14px" color={active ? 'white' : '#909fbb'}>
                      {t('确定')}
                    </Text>
                  )}
                </SubmitButton>
              </CenterFlex>
            </>
          )}
        </Form>
      )
    }, [
      loginType,
      activeTab,
      handleSubmit,
      t,
      errors,
      touched,
      isSubmitting,
      loading,
      active,
      values,
      setFieldValue,
      setActiveTab,
      setConfirmTab,
      props,
      handleOpenServiceModel
    ])

    useEffect(() => {
      // 激活条件
      if (activeTab === 'account') {
        setActive(
          !!(values.username && values.password && !Object.keys(errors).length)
        )
      } else if (activeTab === 'phone') {
        setActive(
          !!(values.phone && values.code && !Object.keys(errors).length)
        )
      } else if (activeTab === 'email') {
        setActive(
          !!(
            values.email &&
            values.code &&
            values.password &&
            !Object.keys(errors).length
          )
        )
      }
    }, [values, activeTab, errors])

    return FormUi
  }
)

const Login = ({ extra, hideClick }) => {
  const [activeTab, setActiveTab] = useState('confirm')
  const [confirmTab, setConfirmTab] = useState('phone')
  const dispatch = useDispatch()

  // 公共方法 登录成功和登录失败
  // const onSuccess = useCallback(({ data, values }) => {}, [])
  // const onError = useCallback(({ props, error, values }) => {}, [])
  // 登录类型
  const loginType = useMemo(() => {
    return {
      confirm: {
        name: 'confirm',
        label: '验证登录',
        form: ConfirmLogin,
        initialValues:
          confirmTab === 'phone'
            ? { phone: '', code: '' }
            : { email: '', code: '' },
        next: 'confirm',
        isShowLabel: false
      }
    }
  }, [confirmTab])

  return (
    <CenterFlex flexDirection="column" padding="0 15px">
      <LoginContent
        setActiveTab={setActiveTab}
        activeTab={activeTab}
        dispatch={dispatch}
        hideClick={hideClick}
        loginType={loginType}
        confirmTab={confirmTab}
        setConfirmTab={setConfirmTab}
      />
    </CenterFlex>
  )
}

export default Login
