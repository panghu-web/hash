import React, { useEffect, useMemo } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
// import * as queryString from 'query-string'
import { shallowEqual, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { TitleTop } from 'components/Header'
import { Form } from 'formik'
import { navigate, useLocation } from '@reach/router'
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
import FormField, { SplitInputField } from 'components/FormField'
import { EmailFormUi } from 'components/PopupKitComponents/components/FormUi'
import FormFooter from './components/FormFooter'
import useStartBehavior from 'hooks/useStartBehavior'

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
        <BetweenFlex
          height="auto"
          color="#333"
          fontSize="12px"
          mb="10px"
          mt="15px"
        >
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

        <EmailFormUi
          t={t}
          isLogin={false}
          errors={errors}
          touched={touched}
          setFieldValue={setFieldValue}
          codeName="email_code"
        />
        {tabList.length > 0 && renderTabs && renderTabs()}
        <StartFlex height="auto" flexWrap="wrap">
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
  const email = useSelector(state => state.user.email, shallowEqual)

  console.log('values', values)

  useEffect(() => {
    setFieldValue('old_email', email)
  }, [email, setFieldValue])
  return useMemo(() => {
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
          <BetweenFlex
            height="auto"
            color="#333"
            fontSize="12px"
            mb="10px"
            mt="15px"
          >
            <Text lineHeight="30px" color="#575e71" fontSize="14px">
              {t('旧邮箱')}
            </Text>
          </BetweenFlex>
          <FormField
            label={t('旧邮箱')}
            placeholder={t('请输入旧邮箱地址')}
            name="old_email"
            type="email"
            errors={errors}
            touched={touched}
            icon="email"
            value={email}
            disabled
          />
          <BetweenFlex height="auto" color="#333" fontSize="12px">
            <Text lineHeight="30px" color="#575e71" fontSize="14px">
              {t('新邮箱')}
            </Text>
          </BetweenFlex>
          <FormField
            label={t('新邮箱')}
            placeholder={t('请输入新邮箱地址')}
            name="email"
            type="email"
            errors={errors}
            touched={touched}
            icon="email"
          />
          {renderTabs({
            customStyle: {
              margin: '5px 0'
            }
          })}

          <StartFlex height="auto" flexWrap="wrap">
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

          <FormFooter
            onSubmit={handleSubmit}
            loading={loading}
            isActived={isActived}
          />
        </ColumnFlex>
      </Form>
    )
  }, [email, errors, handleSubmit, isActived, loading, renderTabs, touched, t])
}

const FormComponent = () => {
  const { t } = useTranslation()
  const { securityBoundVerifiedList = [] } = useSelector(state => state.user)
  const { startSecurityCenter } = useStartBehavior()
  const { state = {} } = useLocation()
  const { type = 'bind' } = state || {}
  const title = {
    bind: t('绑定邮箱'),
    update: t('修改邮箱')
  }

  const pageList = useMemo(() => {
    return {
      bind: {
        title: t('绑定邮箱'),
        next: 'bindEmail',
        tabList: securityBoundVerifiedList.filter(
          item => item.value !== 'security'
        ),
        component: BindFormUi
      },
      update: {
        title: t('修改邮箱'),
        next: 'updateEmail',
        tabList: [
          {
            label: t('手机验证'),
            value: 'phone'
          },
          {
            label: t('谷歌验证'),
            value: 'google'
          }
        ],
        component: UpdateFormUi
      }
    }
  }, [securityBoundVerifiedList, t])

  const currentPage = pageList[type]
  const EnhancedForm = withSecurity({
    next: currentPage.next,
    onSuccess: ({ data }) => {
      startSecurityCenter()
    },
    tabList: currentPage.tabList,
    isControlTab: true,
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
          <EnhancedForm tabList={currentPage.tabList} />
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
