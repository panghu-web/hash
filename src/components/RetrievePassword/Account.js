import React, { useMemo, useState } from 'react'
import useService from 'hooks/useService'

import {
  ColumnFlex,
  CenterFlex,
  Text,
  Button,
  SubmitButton
} from 'components/El'
import Steps from 'components/Steps'
import { useTranslation } from 'react-i18next'
import { withForm } from 'components/ChangePassword'
import { Toast } from 'antd-mobile'
import { Form } from 'formik'
import { FadingCircle } from 'styled-spinkit'
import { navigate } from '@reach/router'

// 找回账号表单 步骤2
const RetrieveAccountResetPwd = ({ setStep, setAccount }) => {
  const { t } = useTranslation()

  const tabList = [
    {
      label: t('手机验证'),
      value: 'phone'
    },
    {
      label: t('邮箱验证'),
      value: 'email'
    }
  ]

  const Component = useMemo(() => {
    return withForm({
      next: 'forgotAccount',
      tabList,
      onReady: ({ values }) => {},
      onSuccess: ({ props, values, data, formState }) => {
        setStep('success')
        setAccount(data.username)
      },
      onError: ({ error }) => {
        error && Toast.fail(error.message, 2)
      }
    })(
      ({
        handleSubmit,
        errors,
        touched,
        values,
        setFieldValue,
        isSubmitting,
        isActived,
        loading,
        renderTabs,
        ...props
      }) => {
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
              {renderTabs()}
              <SubmitButton
                disabled={!isActived}
                active={isActived}
                style={{ height: '40px' }}
              >
                {isSubmitting ? (
                  <>
                    <CenterFlex width="18px" height="18px">
                      <FadingCircle size={16} color={'white'} />
                    </CenterFlex>
                    <Text fontSize="14px" color="white" ml="5px">
                      {t('提交中')}
                      {t('请稍后')}...
                    </Text>
                  </>
                ) : (
                  <Text fontSize="14px" color={isActived ? 'white' : '#909fbb'}>
                    {t('下一步')}
                  </Text>
                )}
              </SubmitButton>
            </CenterFlex>
          </Form>
        )
      }
    )
  }, [setAccount, setStep, t, tabList])
  return <Component />
}

// 找回账号 第一步
const RetrieveAccountStep1 = ({ steps, setAccount, setStep, step }) => {
  return useMemo(() => {
    return (
      <ColumnFlex>
        <Steps
          steps={steps}
          current={steps.findIndex(item => item.value === step)}
        />
        <RetrieveAccountResetPwd setStep={setStep} setAccount={setAccount} />
      </ColumnFlex>
    )
  }, [steps, setStep, setAccount, step])
}
// 找回账号第二步
const RetrieveAccountStep2 = ({ steps, step, hideClick, account }) => {
  const { t } = useTranslation()
  return (
    <ColumnFlex style={{ gap: '5px', textAlign: 'center' }}>
      <Steps
        steps={steps}
        current={steps.findIndex(item => item.value === step)}
      />
      <Text fontSize="18px" color="#575E71">
        {t('您的账号')}
      </Text>
      <Text fontSize="12px" color="#575E71">
        {t('请妥善保存您的账号密码')},{t('请勿泄漏')}!
      </Text>
      <Text fontSize="18px" color="active">
        {account}
      </Text>
      <Button
        bg="active"
        color="white"
        width="50%"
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

const RetrieveAccount = ({ hideClick, tabList, tab, setTab }) => {
  const [account, setAccount] = useState('')
  const { handleOpenServiceModel } = useService()

  const steps = [
    { label: '验证信息', component: RetrieveAccountStep1, value: 'identity' },
    { label: '完成找回', component: RetrieveAccountStep2, value: 'success' }
  ]
  const [step, setStep] = useState('identity')
  const Component = useMemo(() => {
    return steps.find(item => item.value === step).component
  }, [steps, step])

  return useMemo(() => {
    return (
      <ColumnFlex
        padding="10px 15px"
        style={{
          gap: '10px'
        }}
      >
        {step === 'identity' && (
          <CenterFlex
            style={{
              background: '#E7EBF9',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            {tabList.map(item => {
              return (
                <CenterFlex
                  padding="8px 0"
                  borderRadius="8px"
                  style={{
                    width: '50%'
                  }}
                  key={item.value}
                  onClick={() => setTab(item.value)}
                  bg={tab === item.value ? 'active' : ''}
                >
                  <Text color={tab === item.value ? '#fff' : '#575E71'}>
                    {item.label}
                  </Text>
                </CenterFlex>
              )
            })}
          </CenterFlex>
        )}
        <Component
          account={account}
          setAccount={setAccount}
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
            style={{
              cursor: 'pointer'
            }}
            onClick={() => handleOpenServiceModel()}
          >
            联系客服
          </Text>
        </CenterFlex>
      </ColumnFlex>
    )
  }, [
    step,
    tabList,
    tab,
    setTab,
    hideClick,
    account,
    setAccount,
    steps,
    setStep,
    handleOpenServiceModel
  ])
}

export default RetrieveAccount
