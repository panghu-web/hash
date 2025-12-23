import React, { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import useService from 'hooks/useService'

import { ColumnFlex, CenterFlex, Text, Img, Button } from 'components/El'
import Steps from 'components/Steps'
import { useTranslation } from 'react-i18next'
import { withForm } from 'components/ChangePassword'
import { setShowModal } from 'slices/ui'
import { Toast } from 'antd-mobile'
import { Form } from 'formik'
import FormField from 'components/FormField'
import { navigate } from '@reach/router'
// 验证用户名表单 - 找回密码 步骤1
const SecurityNameVerify = ({ setInitialValues, setStep }) => {
  const { t } = useTranslation()
  const Component = useMemo(() => {
    return withForm({
      next: 'forgotPasswordStep1',
      onReady: ({ values }) => {},
      onSuccess: ({ values, data }) => {
        setInitialValues({ ...values, ...data.data })
        setStep('reset')
      },
      onError: ({ props, error, values }) => {
        if (error?.code === 40063) {
          props.dispatch(
            setShowModal({
              type: 'Message',
              extra: {
                maxWidth: '500px',
                message: `请联系上级找回密码！`,
                onConfirm: () => {},
                // onCancel: () => {
                // },
                confirmText: '确认'
              }
            })
          )
        } else {
          error && Toast.fail(error.message, 2)
        }
      }
    })(({ handleSubmit, errors, touched, loading, values, ...props }) => {
      const disabled =
        Object.keys(errors).length > 0 || loading || !values.username
      return (
        <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
          <CenterFlex
            flexDirection="column"
            bg="#fff"
            borderRadius="8px"
            padding="10px"
            style={{
              gap: '10px'
            }}
          >
            <FormField
              label={t('用户名')}
              placeholder={t('请输入用户名')}
              name="username"
              type="text"
              errors={errors}
              touched={touched}
              icon="username"
            />
            <CenterFlex
              bg="active"
              height="40px"
              borderRadius="8px"
              width="110px"
            >
              <Button
                background={disabled ? '#c5cee0' : 'active'}
                disabled={disabled}
                color={disabled ? '#575E71' : 'white'}
                width="100%"
                height="100%"
                fontSize="14px"
                fontWeight="bold"
                type="submit"
                loading={loading}
              >
                {loading ? '提交中...' : t('下一步')}
              </Button>
            </CenterFlex>
          </CenterFlex>
        </Form>
      )
    })
  }, [setInitialValues, setStep, t])
  return <Component />
}

// 重置密码表单 步骤2
const SecurityResetPwd = ({
  setStep,
  initialValues: initialValuesProps = {},
  ...props
}) => {
  const { t } = useTranslation()
  const {
    email_confirmed,
    enabled_google,
    verified_phone,
    username,
    enabled_security,
    security_question,
    security_reminder
  } = initialValuesProps || {}
  const isEveryNone = useMemo(() => {
    return (
      !email_confirmed &&
      !enabled_google &&
      !verified_phone &&
      !enabled_security
    )
  }, [email_confirmed, enabled_google, verified_phone, enabled_security])
  if (!isEveryNone) {
    initialValuesProps?.email &&
      localStorage.setItem('email', initialValuesProps?.email)
    initialValuesProps?.phone &&
      localStorage.setItem('phone', initialValuesProps?.phone)
    initialValuesProps?.key &&
      localStorage.setItem('logged_key', initialValuesProps?.key)
    enabled_security &&
      localStorage.setItem('security_question', security_question)
    enabled_security &&
      localStorage.setItem('security_reminder', security_reminder)
  }

  useEffect(() => {
    return () => {
      localStorage.removeItem('email')
      localStorage.removeItem('phone')
      localStorage.removeItem('logged_key')
      localStorage.removeItem('security_question')
      localStorage.removeItem('security_reminder')
    }
  }, [])
  const tabList = useMemo(() => {
    return [
      {
        label: '邮箱验证',
        value: 'email',
        isShow: email_confirmed
      },
      {
        label: '手机验证',
        value: 'phone',
        isShow: verified_phone
      },
      {
        label: '谷歌验证',
        value: 'google',
        isShow: enabled_google
      },
      {
        label: '密保验证',
        value: 'security',
        isShow: enabled_security
      }
    ].filter(item => item.isShow)
  }, [email_confirmed, enabled_google, enabled_security, verified_phone])
  const Component = useMemo(() => {
    return withForm({
      initialValues: {
        username
      },
      next: 'forgotPasswordStep2',
      onReady: ({ values }) => {},
      onSuccess: ({ values, data }) => {
        setStep('success')
      },
      tabList,
      onError: ({ error, values }) => {
        error && Toast.fail(error.message, 2)
      }
    })(
      ({
        handleSubmit,
        errors,
        touched,
        values,
        setFieldValue,
        renderTabs,
        isSubmitting,
        isActived,
        ...props
      }) => {
        if (isEveryNone) {
          return (
            <ColumnFlex margin="10px 0">
              <Text>{t('当前无可校验方式,请联系客服找回密码')}</Text>
            </ColumnFlex>
          )
        }
        return (
          <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <CenterFlex
              flexDirection="column"
              bg="#fff"
              borderRadius="8px"
              padding="10px"
              style={{
                gap: '10px'
              }}
            >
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
                name="new_password2"
                type="password"
                errors={errors}
                touched={touched}
                icon="password"
              />
              {renderTabs({
                value: {
                  email: initialValuesProps.email,
                  phone: initialValuesProps.phone
                }
              })}
              <CenterFlex
                bg={isActived ? 'active' : '#c5cee0'}
                height="40px"
                borderRadius="8px"
                width="110px"
              >
                <Button
                  color="white"
                  width="100%"
                  height="100%"
                  fontSize="14px"
                  fontWeight="bold"
                  type="submit"
                >
                  {isSubmitting ? t('提交中...') : t('下一步')}
                </Button>
              </CenterFlex>
            </CenterFlex>
          </Form>
        )
      }
    )
  }, [
    initialValuesProps.email,
    initialValuesProps.phone,
    isEveryNone,
    setStep,
    t,
    tabList,
    username
  ])
  return <Component />
}
// 找回密码第一步
const RetrievePasswordStep1 = ({
  tabList,
  tab,
  steps,
  setInitialValues,
  setStep,
  setTab,
  step
}) => {
  return (
    <ColumnFlex
      style={{
        gap: '15px'
      }}
    >
      <Steps
        steps={steps}
        current={steps.findIndex(item => item.value === step)}
      />

      <SecurityNameVerify
        setStep={setStep}
        setInitialValues={setInitialValues}
        tabList={tabList}
        tab={tab}
        steps={steps}
      />
    </ColumnFlex>
  )
}
// 找回密码第二步
const RetrievePasswordStep2 = ({ steps, step, setStep, initialValues }) => {
  return (
    <ColumnFlex>
      <Steps
        steps={steps}
        current={steps.findIndex(item => item.value === step)}
      />
      <SecurityResetPwd setStep={setStep} initialValues={initialValues} />
    </ColumnFlex>
  )
}
// 找回密码第三步
const RetrievePasswordStep3 = ({ steps, step, hideClick }) => {
  const { t } = useTranslation()
  return (
    <ColumnFlex style={{ gap: '20px', textAlign: 'center' }}>
      <Steps
        steps={steps}
        current={steps.findIndex(item => item.value === step)}
      />
      <Img src={require('assets/icons/success.png')} width="80px" />

      <Text fontSize="14px" color="#575E71">
        {t('重置成功')}
        {t('请重新登录')}
      </Text>
      <Button
        bg="active"
        color="white"
        width="100%"
        onClick={() => {
          hideClick && hideClick()
          navigate('/')
        }}
      >
        {t('确定')}
      </Button>
    </ColumnFlex>
  )
}

const RetrievePassword = ({ tabList, tab, setTab, hideClick }) => {
  const { security_question, security_reminder } = useSelector(
    state => state.user
  )
  const { handleOpenServiceModel } = useService()

  // 只初始化一次初始值
  const memoInitialValues = useMemo(() => {
    return {
      username: '',
      security_question: security_question || '',
      security_reminder: security_reminder || '',
      wp_password: ''
    }
  }, [security_question, security_reminder])

  // 用 useState 保持初始值，弹框打开不清空
  const [initialValues, setInitialValues] = useState(memoInitialValues)

  const steps = [
    { label: '身份验证', component: RetrievePasswordStep1, value: 'identity' },
    { label: '重置密码', component: RetrievePasswordStep2, value: 'reset' },
    { label: '完成重置', component: RetrievePasswordStep3, value: 'success' }
  ]

  const [step, setStep] = useState('identity')

  // 找到当前步骤组件
  const Component = steps.find(item => item.value === step).component

  return (
    <ColumnFlex padding="10px 15px" style={{ gap: '10px' }}>
      {step === 'identity' && (
        <CenterFlex
          style={{
            background: '#E7EBF9',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          {tabList.map(item => (
            <CenterFlex
              padding="8px 0"
              borderRadius="8px"
              style={{ width: '50%' }}
              key={item.value}
              onClick={() => setTab(item.value)}
              bg={tab === item.value ? 'active' : ''}
            >
              <Text color={tab === item.value ? '#fff' : '#575E71'}>
                {item.label}
              </Text>
            </CenterFlex>
          ))}
        </CenterFlex>
      )}
      {/* 传递 setInitialValues 给子组件更新数据 */}
      <Component
        initialValues={initialValues}
        setInitialValues={setInitialValues}
        tabList={tabList}
        tab={tab}
        setTab={setTab}
        steps={steps}
        step={step}
        setStep={setStep}
        hideClick={hideClick}
      />
      <CenterFlex>
        <Text color="#909fbb" fontSize="14px">
          如需帮助,请
        </Text>
        <Text
          color="active"
          fontSize="14px"
          style={{ cursor: 'pointer' }}
          onClick={() => handleOpenServiceModel()}
        >
          联系客服
        </Text>
      </CenterFlex>
    </ColumnFlex>
  )
}

export default RetrievePassword
