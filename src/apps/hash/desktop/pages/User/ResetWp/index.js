import React, { useMemo } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
// import * as queryString from 'query-string'
// import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { TitleTop } from 'components/Header'
import { Form } from 'formik'
// import withField from 'hoc/withField'
import { CenterFlex, BetweenFlex, Text, ColumnFlex } from 'components/El'
import withSecurity from 'hoc/withSecurity'
// import { setLocalCache, getLocalCache, removeLocalCache } from 'utils'
import { SplitInputField } from 'components/FormField'

import FormFooter from '../Authenticator/components/FormFooter'
import useStartBehavior from 'hooks/useStartBehavior'

const Layout = styled.div`
  position: relative;
  min-height: 750px;
  width: 100%;
  box-sizing: border-box;
  padding: 44px 15px 60px;
  overflow: auto;
`

const RetrieveFormUi = ({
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
    isControlTab: true,
    enableFormCache: true,
    onSuccess: ({ data }) => {
      startSecurityCenter()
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
  const type = 'retrieve'

  const { t } = useTranslation()

  const pageList = useMemo(() => {
    return {
      retrieve: {
        title: t('找回资金密码'),
        next: 'updateWpPass',
        component: RetrieveFormUi
      }
    }
  }, [t])
  const currentPage = pageList[type]
  return useMemo(() => {
    return (
      <Layout>
        <TitleTop title={currentPage.title} />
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
  }, [currentPage])
}
export default WpPassword
