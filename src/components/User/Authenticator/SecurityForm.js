import React, { useMemo } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
// import * as queryString from 'query-string'
// import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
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

import { FormFooter } from 'components/Footer'
import useStartBehavior from 'hooks/useStartBehavior'
import { shallowEqual, useDispatch, useSelector } from 'react-redux'
import { updateGoogleSwitch } from 'slices/security'
import { Header } from 'components/Header'
const Layout = styled.div`
  position: relative;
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
  ...props
}) => {
  const { t } = useTranslation()
  const { securityLoading } = useSelector(state => state.security, shallowEqual)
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
        {renderTabs({
          customStyle: {
            margin: '5px 0'
          }
        })}

        <ColumnFlex height="auto">
          <StartFlex margin="5px 0">
            <Text color="#6476a0" fontSize="14px">
              谷歌验证码
            </Text>
          </StartFlex>
          <FormField
            label={t('谷歌验证码')}
            placeholder={t('请输入谷歌验证码')}
            name="google_code_new"
            type="text"
            errors={errors}
            touched={touched}
            icon="username"
            suffix="copy"
            onPaste={text => setFieldValue('google_code_new', text)}
          />
        </ColumnFlex>

        <FormFooter
          onSubmit={handleSubmit}
          securityLoading={securityLoading}
          isActived={isActived}
        />
      </ColumnFlex>
    </Form>
  )
}
const UnbindFormUi = ({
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
  const { securityLoading } = useSelector(state => state.security, shallowEqual)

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
        {renderTabs({
          customStyle: {
            margin: '5px 0'
          }
        })}

        <FormFooter
          onSubmit={handleSubmit}
          securityLoading={securityLoading}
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
  const { securityLoading } = useSelector(state => state.security, shallowEqual)

  return (
    <Form
      onSubmit={handleSubmit}
      style={{ width: '100%', height: '100%', position: 'relative' }}
    >
      <ColumnFlex
        justifyContent="flex-start"
        flexDirection="column"
        borderRadius="8px"
        padding="0 15px 80px 15px"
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
        <SplitInputField name="wp_password" />
        {renderTabs({
          customStyle: {
            margin: '5px 0'
          }
        })}

        <ColumnFlex height="auto">
          <StartFlex margin="5px 0">
            <Text color="#6476a0" fontSize="14px">
              新谷歌验证码
            </Text>
          </StartFlex>
          <FormField
            label={t('谷歌验证码')}
            placeholder={t('请输入谷歌验证码')}
            name="google_code_new"
            type="text"
            errors={errors}
            touched={touched}
            icon="username"
            suffix="copy"
            onPaste={text => setFieldValue('google_code_new', text)}
          />
        </ColumnFlex>

        <FormFooter
          onSubmit={handleSubmit}
          securityLoading={securityLoading}
          isActived={isActived}
        />
      </ColumnFlex>
    </Form>
  )
}
const CloseFormUi = ({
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
  const { securityLoading } = useSelector(state => state.security, shallowEqual)

  return (
    <Form
      onSubmit={handleSubmit}
      style={{ width: '100%', height: '100%', position: 'relative' }}
    >
      <ColumnFlex
        justifyContent="flex-start"
        flexDirection="column"
        borderRadius="8px"
        padding="0 15px 80px 15px"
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
        {renderTabs({
          customStyle: {
            margin: '5px 0'
          }
        })}
        <FormFooter
          onSubmit={handleSubmit}
          securityLoading={securityLoading}
          isActived={isActived}
        />
      </ColumnFlex>
    </Form>
  )
}

const FormComponent = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const location = useLocation()
  const { startSecurityCenter } = useStartBehavior()
  const { state = {} } = location || {}

  const { type = 'bind', tfa_key = undefined } = state || {}

  const pageList = useMemo(() => {
    return {
      bind: {
        title: t('绑定谷歌验证码'),
        next: 'bindGoogleqr',
        component: BindFormUi,
        tabList: [
          {
            label: '密保验证',
            value: 'security'
          }
        ]
      },
      unbind: {
        title: t('解绑谷歌验证码'),
        next: 'unbindGoogleqr',
        component: UnbindFormUi,
        onSuccess: ({ data }) => {
          Toast.success(t('解绑谷歌验证码成功'), 2)
          navigate('/user/safety')
        }
      },
      close: {
        title: t('关闭谷歌验证'),
        next: 'checkFundPassword',
        component: CloseFormUi,
        tabList: [
          {
            label: '密保验证',
            value: 'security'
          }
        ],
        onSuccess: ({ data }) => {
          dispatch(
            updateGoogleSwitch({
              enabled_google: false,
              tfa_key: data?.tfa_key
            })
          ).catch(console.warn)
          Toast.success(t('关闭谷歌验证成功'), 2)
          navigate('/user/switch_auth', {
            state: {
              tfa_key: data?.tfa_key
            }
          })
        }
      },
      update: {
        title: t('修改谷歌验证码'),
        next: 'googleChange',
        component: UpdateFormUi,
        tabList: [
          {
            label: '密保验证',
            value: 'security'
          }
        ],
        onSuccess: ({ data }) => {
          Toast.success(t('修改谷歌验证码成功'), 2)
          navigate('/user/switch_auth')
        }
      }
    }
  }, [dispatch, t])
  const currentPage = pageList[type]
  const EnhancedForm = withSecurity({
    next: currentPage.next,
    enableFormCache: true,
    isControlTab: true,
    tabList: currentPage.tabList || undefined,
    initialValues: {
      tfa_key
    },
    onSuccess: values => {
      currentPage.onSuccess
        ? currentPage.onSuccess(values)
        : startSecurityCenter()
    },
    onError: ({ error }) => {
      if (error) {
        error && Toast.fail(error.message, 2)
      }
    }
  })(currentPage.component)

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
        <EnhancedForm />
      </CenterFlex>
    </Layout>
  )
}

//   export default withData({
//     action: fetchEnvelopesConf,
//     Loading: ListLoading
//   })(SecurityForm)

export default FormComponent
