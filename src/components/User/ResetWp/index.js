import React, { useMemo } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
// import * as queryString from 'query-string'
// import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Header } from 'components/Header'
import { Form } from 'formik'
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

import { FormFooter } from 'components/Footer'
import useStartBehavior from 'hooks/useStartBehavior'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 44px 0 100px 0;
  overflow: auto;
  background: #fff;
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
        bg="#fff"
        boxShadow="0 0 12px 0 #cfdff0"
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

        {['email'].includes(currentTab) && (
          <StartFlex mt="5px" height="auto" flexWrap="wrap">
            <Text>
              <Text color="#FF3636">温馨提示：</Text>
              如果您在收件箱中未找到我们的验证码邮件，请留意查收
              <Text as="span" color="#FF3636">
                垃圾邮箱
              </Text>
              或
              <Text as="span" color="#FF3636">
                广告邮件
              </Text>
              文件夹，以防邮件被误拦。如需帮助，请联系客服处理。
            </Text>
          </StartFlex>
        )}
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
    tabList,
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
  return (
    <Layout>
      <Header
        title={currentPage.title}
        bgc={'white'}
        textColor={'#333'}
        serverColor={'#CE1C0D'}
      />
      <CenterFlex borderRadius="8px" flexDirection="column">
        <FormComponent currentPage={currentPage} />
      </CenterFlex>
    </Layout>
  )
}
export default WpPassword
