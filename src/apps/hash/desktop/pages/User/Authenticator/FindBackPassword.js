import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import useService from 'hooks/useService'

import { ColumnFlex, CenterFlex, Text, Img, Button } from 'components/El'
import Steps from 'components/Steps'
import { useTranslation } from 'react-i18next'
import { withForm } from 'components/ChangePassword'
import { Toast } from 'antd-mobile'
import { Form } from 'formik'
import FormField from 'components/FormField'
import { navigate } from '@reach/router'

import { logout } from 'slices/user'
import { TitleTop } from 'components/Header'
import styled from 'styled-components'
import { defaultTabList } from 'hoc/withTabs'
const Layout = styled.div`
  position: relative;
  min-height: 750px;
  box-sizing: border-box;
  width: 100%;
  padding: 44px 15px 60px;
  overflow: hidden;
`

const SecurityResetPwd = ({ setStep, initialValues: initialValuesProps }) => {
  console.log('initialValuesProps', initialValuesProps)
  const { t } = useTranslation()
  const { username } = useSelector(state => state.user)
  const Component = useMemo(() => {
    return withForm({
      next: 'forgotPasswordStep2',
      initialValues: {
        username
      },
      tabList: defaultTabList.filter(item => item.value !== 'security'),
      onReady: ({ values }) => {},
      isControlTab: true,
      onSuccess: ({ values, data }) => {
        setStep('success')
      },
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
        isActived,
        isSubmitting,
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
              {renderTabs()}
              <CenterFlex
                bg={isActived ? 'active' : '#c5cee0'}
                height="40px"
                borderRadius="8px"
                width="110px"
              >
                <Button
                  disabled={!isActived || isSubmitting}
                  color="white"
                  width="100%"
                  height="40px"
                  fontSize="14px"
                  fontWeight="bold"
                  type="submit"
                >
                  {isSubmitting ? (
                    <Text fontSize="14px" color="white" ml="5px">
                      loading...
                    </Text>
                  ) : (
                    t('下一步')
                  )}
                </Button>
              </CenterFlex>
            </CenterFlex>
          </Form>
        )
      }
    )
  }, [setStep, t, username])
  return <Component />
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
  const dispatch = useDispatch()
  return (
    <>
      {/* 全屏遮罩层，点击任意处执行 logout */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 9998, // 低于弹窗内容，保证按钮可见但依旧可点击
          background: 'rgba(0,0,0,0)',
          cursor: 'pointer'
        }}
        onClick={() => {
          dispatch(logout())
          navigate('/')
        }}
      />
      <ColumnFlex style={{ gap: '20px', textAlign: 'center', zIndex: 9999 }}>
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
          height="40px"
          padding="8px"
        >
          {t('确定')}
        </Button>
      </ColumnFlex>
    </>
  )
}

const RetrievePassword = ({
  tabList = [
    { label: '找回密码', value: 'retrievePassword' },
    { label: '重置密码', value: 'resetPassword' }
  ],
  tab = 'retrievePassword',
  setTab,
  hideClick
}) => {
  const { t } = useTranslation()

  const { security_question, security_reminder, username } = useSelector(
    state => state.user
  )
  const { handleOpenServiceModel } = useService()

  // 只初始化一次初始值
  const memoInitialValues = useMemo(() => {
    return {
      username: '',
      security_question: security_question || '',
      security_reminder: security_reminder || ''
    }
  }, [security_question, security_reminder])

  // 用 useState 保持初始值，弹框打开不清空
  const [initialValues, setInitialValues] = useState(memoInitialValues)

  useEffect(() => {
    setInitialValues(prev => ({
      ...prev,
      username
    }))
  }, [username])
  const steps = [
    { label: '重置密码', component: RetrievePasswordStep2, value: 'reset' },
    { label: '完成重置', component: RetrievePasswordStep3, value: 'success' }
  ]

  const [step, setStep] = useState('reset')

  // 找到当前步骤组件
  const Component = steps.find(item => item.value === step).component

  return (
    <Layout>
      {/* 传递 setInitialValues 给子组件更新数据 */}
      <TitleTop title={t('找回登录密码')} />
      <CenterFlex mt="50px" style={{ width: '500px', margin: '0 auto' }}>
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
      </CenterFlex>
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
    </Layout>
  )
}

export default RetrievePassword
