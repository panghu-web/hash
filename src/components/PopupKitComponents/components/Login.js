/*
 * Copyright (c) 2025.
 * Author: ph
 * Team: front engineer
 * License: private
 *
 */
/**
 * @description 登录组件
 * @param {object} props
 * @param {string} props.extra
 * @param {boolean} props.hideClick
 * @returns {React.ReactNode}
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Text, Button, StartFlex, ColumnFlex } from 'components/El'
import Logo from 'components/Logo'
import styled from 'styled-components'
import { Form } from 'formik'
import FormField from 'components/FormField'
import { FadingCircle } from 'styled-spinkit'
import { ConfirmLoginSchema, LoginSchema } from 'schema'
import { useDispatch, useSelector } from 'react-redux'
import { setShowModal } from 'slices/ui'
import withLogin from 'hoc/withLogin'
import QuickLogin from './QuickLogin'
import {
  getLocalCache,
  removeLocalCache,
  setLocalCache,
  clearLocalStorageByRegex
} from 'utils'
import { navigate } from '@reach/router'
import { Toast } from 'antd-mobile'
import { EmailFormUi, PhoneFormUi } from './FormUi'
import Word from './Word'
import useTencentCaptcha from 'hooks/useTencentCaptcha'

const TabContainer = styled(CenterFlex)`
  max-width: 80%;
  height: auto;
  background: transparent;
  gap: 30%;
`

const TabItem = styled(Text)`
  height: 100%;
  font-size: 16px;
  border-bottom: ${props =>
    props.active
      ? `2px solid ${props.theme.colors.active}`
      : '2px solid transparent'};
  cursor: pointer;
  transition: all 0.1s;
  :hover {
    color: ${p => p.theme.colors.active};
  }
`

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

// 账号登录
const AccountLogin = ({
  t,
  errors,
  touched,
  isSubmitting,
  loading,
  active,
  setFieldValue,
  ...props
}) => {
  // const value = JSON.parse(localStorage.getItem('c')) || {}
  // const up = JSON.parse(localStorage.getItem('up')) || {}
  // useEffect(() => {
  //   if (value?.checked) {
  //     setFieldValue('username', up?.username || '')
  //     setFieldValue('password', up?.password || '')
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [])
  return (
    <ColumnFlex borderRadius="8px" padding="10px 0">
      <StartFlex margin="5px 0">
        <Text color="#6476a0" fontSize="14px">
          账号
        </Text>
      </StartFlex>
      <FormField
        label={t('账户')}
        placeholder={t('请输入用户名')}
        name="username"
        type="text"
        errors={errors}
        touched={touched}
        icon="username"
      />
      <StartFlex margin="5px 0">
        <Text color="#6476a0" fontSize="14px">
          密码
        </Text>
      </StartFlex>
      <FormField
        label={t('密码')}
        placeholder={t('请输入密码')}
        name="password"
        type="password"
        errors={errors}
        touched={touched}
        icon="password"
      />
      <Word setFieldValue={setFieldValue} />
    </ColumnFlex>
  )
}
// 验证登录
export const ConfirmLogin = ({
  t,
  errors,
  touched,
  isSubmitting,
  loading,
  active,
  values = {},
  confirmTab,
  setFieldValue,
  setConfirmTab,
  ...props
}) => {
  const Component = confirmTab === 'phone' ? PhoneFormUi : EmailFormUi
  return (
    <Component
      t={t}
      errors={errors}
      touched={touched}
      isSubmitting={isSubmitting}
      loading={loading}
      active={active}
      values={values}
      setFieldValue={setFieldValue}
      setConfirmTab={setConfirmTab}
    />
  )
}

// 登录
const LoginContent = withLogin(props => {
  const { activeTab, hideClick, loginType } = props
  const FieldItem = loginType[activeTab]
  const initialValues = FieldItem.initialValues

  const handleSuccess = useCallback(
    (...args) => {
      FieldItem.onSuccess && FieldItem.onSuccess(...args)
      hideClick && hideClick()
    },
    [FieldItem, hideClick]
  )

  const handleError = useCallback(
    (...args) => {
      FieldItem.onError && FieldItem.onError(...args)
    },
    [FieldItem]
  )

  return {
    ...FieldItem,
    initialValues,
    onSuccess: handleSuccess,
    onError: handleError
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
    confirmTab,
    ...props
  }) => {
    const { t } = useTranslation()
    const [active, setActive] = useState(false)
    const { isDataLoading } = useSelector(state => state.login)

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
            confirmTab={confirmTab}
            {...props}
          />
          {activeTab !== 'success' && (
            <>
              <ColumnFlex
                style={{
                  gap: '10px'
                }}
              >
                <SubmitButton
                  disabled={
                    isSubmitting ||
                    Object.keys(errors).length > 0 ||
                    isDataLoading
                  }
                  active={active && !isDataLoading}
                  style={{ height: '40px' }}
                >
                  {loading ? (
                    <>
                      <CenterFlex width="18px" height="18px">
                        <FadingCircle size={16} color={'white'} />
                      </CenterFlex>
                      <Text fontSize="14px" color="white" ml="5px">
                        {t('登录中')}
                        {t('请稍后')}...
                      </Text>
                    </>
                  ) : (
                    <Text fontSize="14px" color={active ? 'white' : '#909fbb'}>
                      {isDataLoading ? t('数据加载中...') : t('登录')}
                    </Text>
                  )}
                </SubmitButton>
                <Button
                  type="button"
                  disabled={isSubmitting}
                  active={active}
                  background="#e1f1ff"
                  color="active"
                  style={{ height: '40px' }}
                  onClick={() => {
                    dispatch(
                      setShowModal({
                        type: 'Register',
                        extra: {}
                      })
                    )
                  }}
                >
                  <>
                    <Text fontSize="14px" color={'active'}>
                      {t('前往注册')}
                    </Text>
                  </>
                </Button>
              </ColumnFlex>
              <QuickLogin t={t} />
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
      confirmTab,
      props,
      isDataLoading,
      dispatch
    ])

    useEffect(() => {
      // 激活条件
      if (activeTab === 'account') {
        setActive(
          !!(values.username && values.password && !Object.keys(errors).length)
        )
      } else if (activeTab === 'confirm') {
        if (confirmTab === 'phone') {
          setActive(
            !!(values.phone && values.phone_code && !Object.keys(errors).length)
          )
        } else if (confirmTab === 'email') {
          setActive(
            !!(values.email && values.email_code && !Object.keys(errors).length)
          )
        }
      }
    }, [values, activeTab, confirmTab, errors])

    return FormUi
  }
)

const Login = ({ extra, hideClick }) => {
  const { t } = useTranslation()
  const { showCaptcha, initCaptcha } = useTencentCaptcha()
  const [activeTab, setActiveTab] = useState('account')
  const [confirmTab, setConfirmTab] = useState('phone')
  const dispatch = useDispatch()
  const value = getLocalCache('c') || {}

  // dispatch(
  //   setShowModal({
  //     type: 'Confirm',
  //     extra: { values: {}, hasPwd: false }
  //   })
  // )
  // 公共方法 登录成功和登录失败

  const onSuccess = useCallback(
    ({ data, values }) => {
      clearLocalStorageByRegex(
        /TrendChart|ChaseNumberCode|GAME|GROUP|PAGE_TAB|historySelectedData|HashLotteryShopCart/
      )
      const receiveLink = getLocalCache('red_receive')
      if (value?.checked) {
        setLocalCache('up', values)
      }
      Toast.success('登录成功', 1.5)
      setTimeout(() => {
        if (receiveLink) {
          removeLocalCache('red_receive')
          removeLocalCache('red_packet')
          navigate(receiveLink, {
            replace: true
          })
        } else {
          data.is_temp_pwd_user
            ? navigate('/user/change_old_password')
            : navigate('/')
        }
      }, 1000)
    },
    [value.checked]
  )
  const onError = useCallback(
    ({ props, error, values, data }) => {
      const { extra } = error || {}
      if (error?.code === 40045) {
        if (value?.checked) {
          setLocalCache('up', values)
        }
        props.dispatch(
          setShowModal({
            type: 'googleAuthenticator',
            extra: { ...data, value: values, ...extra }
          })
        )
      } else if ([40061].includes(error?.code)) {
        if (value?.checked) {
          setLocalCache('up', values)
        }
        props.dispatch(
          setShowModal({
            type: 'InitialBindingPasswordModal',
            extra: { values }
          })
        )
      } else if ([40034, 40064].includes(error?.code)) {
        if (value?.checked) {
          setLocalCache('up', values)
        }
        const {
          key: security_key = '',
          security_question = '',
          security_reminder = ''
        } = error?.extra || []
        props.dispatch(
          setShowModal({
            type: 'ForceUpdateModal',
            extra: {
              values: {
                username: values.username,
                password: values.password
              },
              security_key,
              security_question,
              security_reminder,
              isEnabledGoogle: false,
              isRiskAccount: error?.code === 40034
            }
          })
        )
      } else if (error?.code === 40091) {
        initCaptcha()
        Toast.fail(error?.message || '处理失败', 2)
        if (value?.checked) {
          setLocalCache('up', values)
        }
      } else {
        Toast.fail(error?.message || '处理失败', 2)
      }
    },
    [initCaptcha, value.checked]
  )
  // 登录类型
  const loginType = useMemo(() => {
    const up = JSON.parse(localStorage.getItem('up'))
    return {
      account: {
        name: 'account',
        label: '账号登录',
        form: AccountLogin,
        initialValues: {
          username: up?.username || '',
          password: up?.password || ''
        },
        next: 'account',
        beforeSubmitPromise: showCaptcha,
        validationSchema: LoginSchema,
        onSuccess,
        onError
      },
      confirm: {
        name: 'confirm',
        label: '验证登录',
        form: ConfirmLogin,
        initialValues:
          confirmTab === 'phone'
            ? { phone: '', phone_code: '' }
            : { email: '', email_code: '' },
        next: 'confirm',
        beforeSubmitPromise: showCaptcha,
        validationSchema:
          confirmTab === 'phone'
            ? ConfirmLoginSchema(['phone', 'phone_code', 'country_code'])
            : ConfirmLoginSchema(['email', 'email_code']),

        onSuccess,
        onError,
        isShowLabel: false
      }
    }
  }, [confirmTab, onError, onSuccess, showCaptcha])

  return (
    <CenterFlex flexDirection="column" padding="0 15px">
      <Logo width="28px" height="auto" fontSize="20px" />
      <TabContainer marginTop="15px">
        {activeTab !== 'success' &&
          Object.values(loginType)
            .filter(item => !item.notHasLabel)
            .map(item => (
              <TabItem
                color={activeTab === item.name ? 'active' : '#909fbb'}
                key={item.name}
                active={activeTab === item.name}
                onClick={() => {
                  setActiveTab(item.name)
                }}
              >
                {t(item.label)}
              </TabItem>
            ))}
      </TabContainer>
      <LoginContent
        setActiveTab={setActiveTab}
        activeTab={activeTab}
        dispatch={dispatch}
        hideClick={hideClick}
        loginType={loginType}
        confirmTab={confirmTab}
        setConfirmTab={setConfirmTab}
        entrancePage="Login"
      />
    </CenterFlex>
  )
}

export default Login
