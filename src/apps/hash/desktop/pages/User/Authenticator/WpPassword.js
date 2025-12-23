import React, { useEffect, useMemo } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
// import * as queryString from 'query-string'
// import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { TitleTop } from 'components/Header'
import { Form } from 'formik'
import { useLocation } from '@reach/router'
// import withField from 'hoc/withField'
import {
  CenterFlex,
  BetweenFlex,
  Text,
  ColumnFlex,
  StartFlex
} from 'components/El'
import withSecurity from 'hoc/withSecurity'
// import { setLocalCache, getLocalCache, removeLocalCache } from 'utils'
import { SplitInputField } from 'components/FormField'

import FormFooter from './components/FormFooter'
import useStartBehavior from 'hooks/useStartBehavior'
import { navigate } from '@reach/router'
import { useDispatch, useSelector } from 'react-redux'
import { fetchSecurityQuestions } from 'slices/hash'

const Layout = styled.div`
  position: relative;
  min-height: 750px;
  width: 100%;
  box-sizing: border-box;
  padding: 44px 15px 60px;
  overflow: auto;
`

const SetWpFormUi = ({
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
  const { security_questions } = useSelector(state => state.hash)
  useEffect(() => {
    console.log(security_questions, 'security_questions?.[0]')
    if (security_questions?.[0] && currentTab === 'security') {
      setFieldValue('security_question', security_questions[0])
    }
  }, [security_questions, setFieldValue, currentTab])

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
      >
        <StartFlex>
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('资金密码')}
          </Text>
        </StartFlex>

        <SplitInputField />
        <StartFlex>
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('确认资金密码')}
          </Text>
        </StartFlex>
        <SplitInputField name="wp_password2" />

        {renderTabs({
          customStyle: {
            margin: '5px 0'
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

const UpdateFormUi = ({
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
      >
        <BetweenFlex height="auto" color="#333" fontSize="12px">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('资金密码')}
          </Text>

          <Text
            fontSize="14px"
            color="active"
            onClick={() =>
              navigate('/user/reset_wp', {
                replace: true,
                state: {
                  type: 'retrieve'
                }
              })
            }
          >
            {t('忘记资金密码')}？
          </Text>
        </BetweenFlex>
        <SplitInputField />
        <BetweenFlex height="auto" color="#333" fontSize="12px">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('新资金密码')}
          </Text>
        </BetweenFlex>
        <SplitInputField name="new_wp_password" />
        <BetweenFlex height="auto" color="#333" fontSize="12px">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('确认新资金密码')}
          </Text>
        </BetweenFlex>
        <SplitInputField name="new_wp_password2" />
        {renderTabs({
          customStyle: {
            margin: '5px 0'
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
const FormComponent = ({ currentPage, tabList }) => {
  const { startSecurityCenter } = useStartBehavior()

  const EnhancedForm = withSecurity({
    next: currentPage.next,
    initialValues: currentPage.initialValues,
    validationSchema: currentPage.validationSchema,
    tabList: currentPage.tabList,
    isControlTab: currentPage.isControlTab,
    onSuccess: ({ data }) => {
      if (currentPage.nextAction) {
        if (currentPage.nextAction === 'goToAuthenticator') {
          navigate('/user/authenticator')
        }
      } else {
        startSecurityCenter()
      }
      Toast.success(`${currentPage.title}成功`)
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

const WpPassword = () => {
  const { state = {} } = useLocation()
  const { type = 'bind', tabList = [], nextAction } = state || {}
  console.log('tabList', tabList)

  const { security_questions } = useSelector(state => state.hash)
  const dispatch = useDispatch()
  const { t } = useTranslation()

  // 获取密保问题列表
  useEffect(() => {
    if (!security_questions || security_questions.length === 0) {
      dispatch(fetchSecurityQuestions())
    }
  }, [dispatch, security_questions])
  const { email_confirmed, phone_confirmed } = useSelector(state => state.user)
  const isBind = useMemo(() => {
    return email_confirmed || phone_confirmed
  }, [email_confirmed, phone_confirmed])
  const pageList = useMemo(() => {
    return {
      bind: {
        title: t('设置资金密码'),
        next: 'setWpPass',
        component: SetWpFormUi,
        nextAction,
        tabList:
          tabList.length > 0
            ? tabList
            : [
                {
                  label: '绑定手机',
                  value: 'phone'
                },
                {
                  label: '绑定邮箱',
                  value: 'email'
                },

                {
                  label: '绑定密保',
                  value: 'security'
                }
              ],
        isControlTab: isBind
      },
      update: {
        title: t('修改资金密码'),
        next: 'updateWpPass',
        component: UpdateFormUi,
        isControlTab: true,
        tabList: [
          {
            label: '手机验证',
            value: 'phone'
          },
          {
            label: '邮箱验证',
            value: 'email'
          }
        ]
      }
    }
  }, [isBind, nextAction, t, tabList])

  const currentPage = pageList[type]

  return (
    <Layout>
      <TitleTop title={currentPage?.title} />
      <CenterFlex
        borderRadius="8px"
        flexDirection="column"
        margin="0 auto"
        maxWidth="500px"
      >
        <FormComponent currentPage={currentPage} />
      </CenterFlex>
    </Layout>
  )
}
export default WpPassword
