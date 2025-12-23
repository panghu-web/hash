import React, { useMemo } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
// import * as queryString from 'query-string'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { TitleTop } from 'components/Header'
import { Form } from 'formik'
import { useLocation } from '@reach/router'
// import withField from 'hoc/withField'
import { CenterFlex, ColumnFlex } from 'components/El'
import withSecurity from 'hoc/withSecurity'
// import { setLocalCache, getLocalCache, removeLocalCache } from 'utils'
import { PhoneFormUi, WpPasswordFormUi } from 'components/PopupKitComponents/components/FormUi'
import useStartBehavior from 'hooks/useStartBehavior'
import FormFooter from './components/FormFooter'
const Layout = styled.div`
  position: relative;
  min-height: 750px;
  box-sizing: border-box;
  width: 100%;
  padding: 44px 15px 60px;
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
        <WpPasswordFormUi
          values={values}
          setFieldValue={setFieldValue}
        />
        <PhoneFormUi
          event="bind_phone"
          values={values}
          t={t}
          isLogin={false}
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
          codeName="phone_code"
        />

        {tabList.length > 0 && renderTabs && renderTabs()}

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
        <PhoneFormUi
          isLogin={true}
          t={t}
          values={values}
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
          disabled={true}
          phoneName="old_phone"
          codeName="old_sms_code"
          countryCodeName="old_country_code"
          codeTitle={t('旧手机验证码')}
          sendType="old_phone"
        />
        <PhoneFormUi
          isLogin={false}
          t={t}
          values={values}
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
          phoneTitle={t('新手机')}
          codeTitle={t('新手机验证码')}
        />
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
  const { securityBoundVerifiedList = [] } = useSelector(state => state.user)
  const { startSecurityCenter } = useStartBehavior()
  const { state = {} } = useLocation()
  const { type = 'bind' } = state || {}
  const title = {
    bind: t('绑定手机'),
    update: t('修改手机')
  }
  const updateEmailInitialValues = {
    old_email: '',
    email: ''
  }
  const tabList = [
    {
      label: t('手机验证'),
      value: 'phone',
      schemaList: {
        phone: '',
        phone_code: '',
        ...updateEmailInitialValues
      }
    },
    {
      label: t('谷歌验证'),
      value: 'google',
      schemaList: {
        google_code: '',
        ...updateEmailInitialValues
      }
    }
  ]

  const pageList = useMemo(() => {
    return {
      bind: {
        title: t('绑定手机'),
        next: 'bindPhone',
        tabList: securityBoundVerifiedList.filter(item => item.value !== 'security'),
        component: BindFormUi
      },
      update: {
        title: t('修改手机'),
        next: 'updatePhone',
        tabList: tabList,
        component: UpdateFormUi
      }
    }
  }, [securityBoundVerifiedList, t, tabList])
  const currentPage = pageList[type]
  const EnhancedForm = withSecurity({
    next: currentPage.next,
    initialValues: currentPage.initialValues,
    validationSchema: currentPage.validationSchema,
    tabList: currentPage.tabList,
    enableFormCache: true,
    onSuccess: ({ data }) => {
      startSecurityCenter()
      Toast.success(t('绑定成功'), 2)
    },
    onError: ({ error }) => {
      if (error) {
 error && Toast.fail(error.message, 2)
      }
    }
  })(currentPage.component)

  return useMemo(
    () => (
      <Layout>
        <TitleTop title={title[type]} />
        <CenterFlex
          margin="0 auto"
          maxWidth="500px"
          borderRadius="8px"
          flexDirection="column"
        >
          <EnhancedForm tabList={currentPage.tabList}/>
        </CenterFlex>
      </Layout>
    ),
    [currentPage.tabList, title, type]
  )
}

//   export default withData({
//     action: fetchEnvelopesConf,
//     Loading: ListLoading
//   })(SecurityForm)

export default FormComponent
