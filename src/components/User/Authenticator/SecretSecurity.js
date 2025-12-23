import React, { useMemo, useEffect } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
// import * as queryString from 'query-string'
// import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { navigate, useLocation } from '@reach/router'
// import withField from 'hoc/withField'
import { CenterFlex, BetweenFlex, Text, ColumnFlex } from 'components/El'
import withSecurity from 'hoc/withSecurity'
// import { setLocalCache, getLocalCache, removeLocalCache } from 'utils'
import { SplitInputField } from 'components/FormField'

import useStartBehavior from 'hooks/useStartBehavior'
import { useSelector, useDispatch } from 'react-redux'
import { SetSecurity, SecurityTips } from 'components/Security'
import { fetchSecurityQuestions } from 'slices/hash'
import { Header } from 'components/Header'
import { FormFooter } from 'components/Footer'
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 44px 0 60px 0;
  overflow: hidden;
`

const BindFormUi = ({
  loading,
  handleSubmit,
  setFieldValue,
  errors,
  touched,
  renderTabs,
  values,
  currentTab,
  isActived,
  tabList = [],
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
            onClick={() => navigate('/user/reset_wp')}
            style={{
              cursor: 'pointer'
            }}
          >
            {t('忘记资金密码')}？
          </Text>
        </BetweenFlex>
        <SplitInputField />

        <SetSecurity
          security_question_field="new_security_question"
          security_code_field="new_security_code"
          security_reminder_field="new_security_reminder"
          values={values}
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
          isReset={false}
        />

       {tabList.length > 0 && renderTabs && renderTabs()}

        <SecurityTips />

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
        height="auto"
      >
        <BetweenFlex height="auto" color="#333" fontSize="12px">
          <Text lineHeight="30px" color="#575e71" fontSize="14px">
            {t('资金密码')}
          </Text>

          <Text
            fontSize="14px"
            color="active"
            onClick={() => navigate('/user/reset_wp')}
            style={{
              cursor: 'pointer'
            }}
          >
            {t('忘记资金密码')}？
          </Text>
        </BetweenFlex>
        <SplitInputField />

        <SetSecurity
          security_question_field="new_security_question"
          security_code_field="new_security_code"
          security_reminder_field="new_security_reminder"
          values={values}
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
          isReset={true}
        />

        {renderTabs({
          customStyle: { margin: '10px 0' },
          formField: {
            security_question_label: '您旧的密保答案',
            security_reminder_label: '旧的密保提示',
            security_code_label: '旧密保答案',
            security_code_placeholder: '请输入旧的密保答案'
          }
        })}

        <SecurityTips />

        <FormFooter
          onSubmit={handleSubmit}
          loading={loading}
          isActived={isActived}
        />
      </ColumnFlex>
    </Form>
  )
}

const FormComponent = () => {
  const { t } = useTranslation()
  const { startSecurityCenter } = useStartBehavior()
  const { state = {} } = useLocation()
  const { type = 'bind' } = state || {}
  const dispatch = useDispatch()
  const { securityBoundVerifiedList = [] } = useSelector(state => state.user)
  const { security_questions } = useSelector(state => state.hash)

  // 获取密保问题列表
  useEffect(() => {
    if (!security_questions || security_questions.length === 0) {
      dispatch(fetchSecurityQuestions())
    }
  }, [dispatch, security_questions])
  const updateEmailInitialValues = {
    wp_password: '',
    new_security_question: security_questions?.[0] || '',
    new_security_code: '',
    new_security_reminder: ''
  }
  const tabList = securityBoundVerifiedList.map(i => {
    return {
      ...i,
      schemaList: {...i.schemaList, ...updateEmailInitialValues}
    }
  })
  const pageList = useMemo(() => {
    return {
      bind: {
        title: t('设置密保'),
        next: 'setSecurity',
        component: BindFormUi
      },
      update: {
        title: t('修改密保'),
        next: 'updateSecurity',
        component: UpdateFormUi
      }
    }
  }, [t])

  const currentPage = pageList[type]
  const EnhancedForm = withSecurity({
    next: currentPage.next,
    initialValues: currentPage.initialValues,
    validationSchema: currentPage.validationSchema,
    tabList,
    isControlTab: true,
    enableFormCache: true,
    onSuccess: ({ data }) => {
      Toast.success(t('设置成功'), 2)
      startSecurityCenter()
    },
    onError: ({ error }) => {
      error && error && Toast.fail(error.message, 2)
    }
  })(currentPage.component)

  return useMemo(() => {
    return (
      <Layout>
        <Header
          title={currentPage.title}
          bgc={'white'}
          textColor={'#333'}
          serverColor={'#4080FF'}
          right={<></>}
        />
        <CenterFlex
          margin="0 auto"
          maxWidth="500px"
          borderRadius="8px"
          flexDirection="column"
        >
          <EnhancedForm tabList={tabList} />
        </CenterFlex>
      </Layout>
    )
  }, [currentPage.title, tabList])
}

export default FormComponent
