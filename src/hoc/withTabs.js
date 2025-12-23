import React, { useState, useEffect, useCallback } from 'react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { CenterFlex, ColumnFlex, StartFlex, Text } from 'components/El'
import {
  EmailFormUi,
  PhoneFormUi
} from 'components/PopupKitComponents/components/FormUi'
import { SecurityField, SetSecurity } from 'components/Security'
import FormField from 'components/FormField'

export const defaultTabList = [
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
  },
  {
    label: '密保验证',
    value: 'security'
  }
]

const excludeField = {
  email: {
    country_code: '',
    phone: '',
    phone_code: '',
    security_question: '',
    security_code: '',
    google_code: ''
  },
  phone: {
    // email: '',
    email_code: '',
    security_question: '',
    security_code: '',
    google_code: ''
  },
  google: {
    country_code: '',
    phone: '',
    phone_code: '',
    // email: '',
    email_code: '',
    security_question: '',
    security_code: ''
  },
  security: {
    country_code: '',
    phone: '',
    phone_code: '',
    // email: '',
    email_code: '',
    google_code: ''
  }
}

export default ({
  defaultTab = null,
  isControlTab = false,
  isUseHocForm = true,
  currentTabRef,
  formValuesRef,
  tabList = [],
  ...hocProps
}) => WrappedComponent => {
  // 当有传入tabList并且有值时使用传入的tabList，否则使用默认的
  let newTabList = tabList ? tabList : defaultTabList
  const localData = {
    phone: localStorage.getItem('phone'),
    email: localStorage.getItem('email'),
    security_question: localStorage.getItem('security_question'),
    security_reminder: localStorage.getItem('security_reminder'),
    country_code: localStorage.getItem('country_code')
  }

  const TabsComponent = props => {
    const { t } = useTranslation()

    // Redux state
    const { email_confirmed, phone_confirmed, two_factor_auth = {} } =
      useSelector(state => state.user) || {}
    const { enabled_google, enabled_security } = two_factor_auth || {}

    // Local state
    const [loading, setLoading] = useState(false)

    // Helper function to get default tab
    const getDefaultTab = useCallback(() => {
      if (isControlTab) {
        // 当 isControlTab === true 时，根据用户的验证状态过滤tab
        const verifiedTabs = newTabList.filter(tab => {
          if (tab.value === 'email') return email_confirmed
          if (tab.value === 'phone') return phone_confirmed
          if (tab.value === 'google') return enabled_google
          if (tab.value === 'security') return enabled_security
          return true
        })

        return (
          defaultTab || verifiedTabs[0]?.value || newTabList?.[0]?.value || null
        )
      } else {
        // 当 isControlTab === false 时，显示全部tab
        return defaultTab || newTabList?.[0]?.value || null
      }
    }, [email_confirmed, phone_confirmed, enabled_google, enabled_security])

    // Initialize current tab
    const [currentTab, setCurrentTab] = useState(() => {
      const defaultTab = getDefaultTab()
      if (currentTabRef) {
        currentTabRef.current = defaultTab
      }
      return defaultTab
    })

    // Tab change handler
    const handleTabChange = useCallback(
      (newTab, tabItem) => {
        setCurrentTab(newTab)

        const prevFields =
          newTabList?.find(tab => tab.value === formValuesRef?.current)
            ?.fields || []
        const newFields =
          newTabList?.find(tab => tab.value === newTab)?.fields || []
        const formKeys = Object.keys(formValuesRef?.current || {})
        const fieldsToKeep = formKeys.filter(
          field => !prevFields.includes(field)
        )

        const newValues = {}
        fieldsToKeep.forEach(field => {
          newValues[field] = formValuesRef?.current?.[field]
        })
        newFields.forEach(field => {
          if (!(field in newValues)) {
            newValues[field] = ''
          }
        })

        console.log('newValues', newValues, excludeField[newTab])

        if (excludeField[newTab]) {
          const excludValues = Object.fromEntries(
            Object.entries(newValues).filter(
              ([key]) => !(key in excludeField[newTab])
            )
          )

          props.setValues && props.setValues(excludValues)
        } else {
          props.setValues && props.setValues(newValues)
        }
      },
      [props]
    )

    // Render tabs function
    const renderTabs = useCallback(
      ({ customStyle = {}, formField = {} } = {}) => {
        let renderTabList

        if (isControlTab) {
          // 当 isControlTab === true 时，根据用户的验证状态过滤tab
          renderTabList = newTabList.filter(tab => {
            if (tab.value === 'email') return email_confirmed
            if (tab.value === 'phone') return phone_confirmed
            if (tab.value === 'google') return enabled_google
            if (tab.value === 'security') return enabled_security
            return true
          })
        } else {
          // 当 isControlTab === false 时，显示全部tab
          renderTabList = newTabList
        }

        if (renderTabList.length === 0) return null

        const filteredTabs = renderTabList.filter(item => {
          // 当用户谷歌和密保一起绑定时只显示谷歌
          if (item.value === 'security' && enabled_google && enabled_security) {
            return false
          }
          return true
        })

        return (
          <ColumnFlex>
            {/* 当只有一个tab时不显示tab选项卡，多个tab时才显示 */}
            {filteredTabs.length > 1 && (
              <CenterFlex {...customStyle} bg="#E7EBF9" borderRadius="8px">
                {filteredTabs.map((item, index) => (
                  <CenterFlex
                    key={item.value}
                    padding="8px 0"
                    borderRadius={
                      index === 0
                        ? '8px 0 0 8px'
                        : index === filteredTabs.length - 1
                        ? '0 8px 8px 0'
                        : '0'
                    }
                    style={{
                      width: `${100 / filteredTabs.length}%`,
                      cursor: loading ? 'not-allowed' : 'pointer',
                      opacity: loading ? 0.7 : 1
                    }}
                    onClick={() => {
                      if (!loading) {
                        handleTabChange(item.value, item)
                      }
                    }}
                    bg={currentTab === item.value ? 'active' : ''}
                  >
                    <Text
                      color={currentTab === item.value ? '#fff' : '#575E71'}
                    >
                      {item.label}
                    </Text>
                  </CenterFlex>
                ))}
              </CenterFlex>
            )}
            {/* 根据tab渲染对应的表单 - 无论有几个tab都显示表单 */}
            {isUseHocForm && (
              <>
                {/* 邮箱 */}
                {['email'].includes(currentTab) && (
                  <EmailFormUi
                    isLogin={email_confirmed}
                    t={t}
                    values={props.values}
                    errors={props.errors}
                    touched={props.touched}
                    setFieldValue={props.setFieldValue}
                    disabled={email_confirmed || !!localData.email}
                    email={localData.email}
                  />
                )}
                {/* 手机 */}
                {['phone'].includes(currentTab) && (
                  <PhoneFormUi
                    isLogin={phone_confirmed}
                    t={t}
                    values={props.values}
                    errors={props.errors}
                    touched={props.touched}
                    setFieldValue={props.setFieldValue}
                    disabled={phone_confirmed || !!localData.phone}
                    phone={localData.phone}
                    countryCode={localData.country_code}
                  />
                )}
                {['google'].includes(currentTab) && (
                  <ColumnFlex height="auto">
                    <StartFlex margin="5px 0">
                      <Text color="#6476a0" fontSize="14px">
                        谷歌验证码
                      </Text>
                    </StartFlex>
                    <FormField
                      label={t('谷歌验证码')}
                      placeholder={t('请输入谷歌验证码')}
                      name="google_code"
                      type="text"
                      errors={props.errors}
                      touched={props.touched}
                      icon="username"
                      suffix="copy"
                      onPaste={text => {
                        const { formikRef } = hocProps || {}
                        if (formikRef?.current?.setFieldValue) {
                          formikRef.current.setFieldValue('google_code', text)
                        } else if (props.setFieldValue) {
                          props.setFieldValue('google_code', text)
                        }
                      }}
                    />
                  </ColumnFlex>
                )}

                {/* 密保 */}
                {['security'].includes(currentTab) &&
                  (enabled_security || localData.security_question ? (
                    <SecurityField
                      values={props.values}
                      errors={props.errors}
                      touched={props.touched}
                      formField={formField}
                      setFieldValue={props.setFieldValue}
                      _security_question={localData.security_question}
                      _security_reminder={localData.security_reminder}
                    />
                  ) : (
                    <SetSecurity
                      isReset={true}
                      _label_height="46px"
                      values={props.values}
                      errors={props.errors}
                      touched={props.touched}
                      formField={formField}
                      setFieldValue={props.setFieldValue}
                    />
                  ))}
              </>
            )}
          </ColumnFlex>
        )
      },
      [
        currentTab,
        t,
        props,
        email_confirmed,
        phone_confirmed,
        enabled_security,
        enabled_google,
        loading,
        handleTabChange
      ]
    )

    // Effects
    useEffect(() => {
      if (currentTabRef) {
        currentTabRef.current = currentTab
      }
    }, [currentTab])

    // Set initial values from localData
    useEffect(() => {
      if (props.setFieldValue && localData) {
        // 设置邮箱
        if (localData.email) {
          props.setFieldValue('email', localData.email)
        }
        // 设置手机号
        if (localData.phone) {
          props.setFieldValue('phone', localData.phone)
        }
        // 设置国家代码
        if (localData.country_code) {
          props.setFieldValue('country_code', localData.country_code)
        }
        // 设置密保问题
        if (localData.security_question) {
          props.setFieldValue('security_question', localData.security_question)
        }
        // 设置密保提示
        if (localData.security_reminder) {
          props.setFieldValue('security_reminder', localData.security_reminder)
        }
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.setFieldValue, localData])

    // Auto-switch tab when only one verified tab available
    useEffect(() => {
      let verifiedTabs

      if (isControlTab) {
        // 当 isControlTab === true 时，根据用户的验证状态过滤tab
        verifiedTabs = newTabList.filter(tab => {
          if (tab.value === 'email') return email_confirmed
          if (tab.value === 'phone') return phone_confirmed
          if (tab.value === 'google') return enabled_google
          if (tab.value === 'security') return enabled_security
          return true
        })
      } else {
        // 当 isControlTab === false 时，使用全部tab
        verifiedTabs = newTabList
      }

      if (verifiedTabs.length === 1 && currentTab !== verifiedTabs[0].value) {
        handleTabChange(verifiedTabs[0].value)
      }
    }, [
      email_confirmed,
      phone_confirmed,
      enabled_google,
      enabled_security,
      currentTab,
      handleTabChange
    ])

    return (
      <WrappedComponent
        {...props}
        {...hocProps}
        currentTab={currentTab}
        onTabChange={handleTabChange}
        renderTabs={renderTabs}
        loading={loading}
        setLoading={setLoading}
      />
    )
  }

  return TabsComponent
}
