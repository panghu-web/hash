import React, { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import FormField, { SplitInputField } from 'components/FormField'
import { Toast } from 'antd-mobile'
import { StartFlex, CenterFlex, Text } from 'components/El'
import { ListLoading } from 'components/Loading'
import Service from 'components/Service'

import { FadingCircle } from 'styled-spinkit'

import withSecurity from 'hoc/withSecurity'
import { useSelector } from 'react-redux'

// 这个是 Form UI 组件，内含所有 Tab 对应的表单字段和切换逻辑
const FormUi = ({
  handleSubmit,
  values,
  setFieldValue,
  validateForm,
  setFieldError,
  errors,
  touched,
  extra = {},
  tabList,
  currentTab,
  setCurrentTab,
  formCache,
  setFormCache,
  isActived,
  renderTabs,
  loading,
  ...props
}) => {
  const { t } = useTranslation()
  const { hasPwd } = extra

  return (
    <>
      <StartFlex
        flexDirection="column"
        alignItems="flex-start"
        bg="#fff"
        padding="10px"
        style={{
          maxHeight: '70vh',
          overflow: 'auto'
        }}
      >
        {loading && <ListLoading />}

        {hasPwd && (
          <>
            <Text lineHeight="30px" color="#575e71" fontSize="14px">
              {t('修改密码')}
            </Text>
            <FormField
              label={t('密码')}
              placeholder={t('请输入密码')}
              name="new_password"
              type="password"
              errors={errors}
              touched={touched}
              icon="password"
            />
            <FormField
              label={t('确认密码')}
              placeholder={t('请再次输入密码')}
              name="new_password1"
              type="password"
              errors={errors}
              touched={touched}
              icon="password"
            />
          </>
        )}

        <Text lineHeight="30px" color="#575e71" fontSize="14px">
          {t('设置资金密码')}
        </Text>

        <SplitInputField name="wp_password" />

        <Text lineHeight="30px" color="#575e71" fontSize="14px">
          {t('确认资金密码')}
        </Text>
        <SplitInputField name="wp_password2" />
        {renderTabs && renderTabs()}
      </StartFlex>

      <CenterFlex height="auto" padding="10px 10px 0">
        <CenterFlex
          height="40px"
          bg={isActived ? 'active' : '#c5cee0'}
          borderRadius="8px"
          onClick={() => {
            if (loading) return
            validateForm().then(e => {
              const errorsText = Object.values(e).join(',')
              if (errorsText) {
                Toast.fail(errorsText, 1.5)
              } else {
                handleSubmit()
              }
            })
          }}
          style={{ cursor: loading ? 'not-allowed' : 'pointer' }}
        >
          {loading ? (
            <>
              <CenterFlex width="18px" height="18px">
                <FadingCircle size={16} color={'white'} />
              </CenterFlex>
              <Text fontSize="14px" color="white" ml="5px">
                loading...
              </Text>
            </>
          ) : (
            <Text fontSize="14px" color="white">
              {t('确定')}
            </Text>
          )}
        </CenterFlex>
      </CenterFlex>
      <Service />
    </>
  )
}

// 初始绑定资金密码 密保问题 重置密码 主组件
const InitialBindingModalContent = ({ extra, hideClick }) => {
  const { values, hasPwd } = extra

  const [formCache, setFormCache] = useState({})

  const { email_confirmed, phone_confirmed } = useSelector(state => state.user)
  const isBind = useMemo(() => {
    return email_confirmed || phone_confirmed
  }, [email_confirmed, phone_confirmed])
  // 合成完整的初始值，包含所有 tab 的初始字段和公共字段
  const initialValues = useMemo(() => {
    return {
      ...values,
      ...(hasPwd ? { new_password: '', new_password1: '' } : {}),
      wp_password: '',
      wp_password1: ''
    }
  }, [values, hasPwd])

  // 用 withForm 包装 FormUi，注入 initialValues 和校验规则
  const Component = useMemo(
    () =>
      withSecurity({
        initialValues,
        next: 'setWpPass',
        tabList: [
          {
            label: '手机验证',
            value: 'phone'
          },
          {
            label: '邮箱验证',
            value: 'email'
          },
          {
            label: '谷歌验证',
            value: 'google'
          }
        ],
        isControlTab: isBind,
        onSuccess: ({ props, values, formState }) => {
          hideClick()
        },
        onError: ({ error }) => {
          error && Toast.fail(error.message, 2)
        }
      })(props => (
        <FormUi
          {...props}
          extra={extra}
          formCache={formCache}
          setFormCache={setFormCache}
        />
      )),
    [initialValues, isBind, hideClick, extra, formCache]
  )

  return <Component />
}

export default InitialBindingModalContent
