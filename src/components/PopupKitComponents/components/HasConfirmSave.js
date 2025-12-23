import React, { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Toast } from 'antd-mobile'
import { CenterFlex, Text, ColumnFlex, Button, StartFlex } from 'components/El'
import { navigate } from '@reach/router'
import useService from 'hooks/useService'
import withSecurity from 'hoc/withSecurity'
import { Form } from 'formik'
import { addEllipsis, formatArea } from 'utils'

const FormUi = ({
  handleSubmit,
  setFieldValue,
  validateForm,
  setFieldError,
  errors,
  touched,
  odds = [],
  _security_question = '',
  _showTip = true,
  _security_reminder = '',

  isMin = true,
  _label_height = '30px',
  extra = {},
  security_code_field = 'security_code',
  hideClick,
  renderTabs,
  isActived,
  loading,
  ...props
}) => {
  const { t } = useTranslation()
  const { handleOpenServiceModel } = useService()

  const { values } = extra || {}
  console.log('extra', extra)
  const {
    last_login_country = '',
    last_login_province = '',
    last_login_city = '',
    last_login_ip = '',
    current_login_country = '',
    current_login_province = '',
    current_login_city = '',
    current_login_ip = '',
    username = '',
    password = '',
    logged_key = ''
  } = values || {}
  const lastLoginArea = formatArea(
    last_login_country,
    last_login_province,
    last_login_city
  )
  const currentLoginArea = formatArea(
    current_login_country,
    current_login_province,
    current_login_city
  )
  useEffect(() => {
    setFieldValue('username', username)
  }, [username, password, setFieldValue])
  useEffect(() => {
    setFieldValue('password', password)
  }, [password, setFieldValue])
  useEffect(() => {
    setFieldValue('key', logged_key)
  }, [logged_key, setFieldValue])
  return useMemo(() => {
    return (
      <ColumnFlex padding="10px">
        <Form style={{ width: '100%' }} onSubmit={handleSubmit}>
          <ColumnFlex style={{ gap: '10px' }}>
            <ColumnFlex>
              <Text color="#FF3636">
                您的账号信息存在泄漏风险,需进行安全认证
              </Text>
              <ColumnFlex
                padding="10px"
                bg="#F6F9FE"
                style={{
                  alignItems: 'flex-start',
                  gap: '5px'
                }}
              >
                <Text color="#333333" fontSize="12px">
                  登录信息
                </Text>
                <StartFlex style={{ gap: '10px' }}>
                  <Text color="#909fbb" fontSize="12px">
                    上次
                  </Text>
                  <Text color="#909fbb" fontSize="12px">
                    {lastLoginArea}
                  </Text>
                  <Text color="#909fbb" fontSize="12px">
                    {addEllipsis(last_login_ip)}
                  </Text>
                </StartFlex>
                <StartFlex style={{ gap: '10px' }}>
                  <Text color="#909fbb" fontSize="12px">
                    当前
                  </Text>
                  <Text color="#909fbb" fontSize="12px">
                    {currentLoginArea}
                  </Text>
                  <Text color="#909fbb" fontSize="12px">
                    {addEllipsis(current_login_ip)}
                  </Text>
                </StartFlex>
              </ColumnFlex>
            </ColumnFlex>

            {renderTabs()}
            <CenterFlex
              height="auto"
              padding="10px 10px 0"
              style={{ gap: '10px' }}
            >
              <CenterFlex
                bg="#e1f1ff"
                color="active"
                fontSize="14px"
                height="40px"
                width="100%"
                borderRadius="8px"
                onClick={() => {
                  handleOpenServiceModel()
                }}
                style={{
                  cursor: 'pointer'
                }}
              >
                {t('联系客服')}
              </CenterFlex>
              <Button
                height="40px"
                bg={isActived ? 'active' : '#c5cee0'}
                borderRadius="8px"
                disabled={!isActived}
                type="submit"
                style={{
                  cursor: 'pointer'
                }}
              >
                {loading ? (
                  <>
                    <Text fontSize="14px" color="white" ml="5px">
                      loading...
                    </Text>
                  </>
                ) : (
                  <Text fontSize="14px" color={true ? 'white' : '#909fbb'}>
                    {t('确定')}
                  </Text>
                )}
              </Button>
            </CenterFlex>
            {/* <Service /> */}
          </ColumnFlex>
        </Form>
      </ColumnFlex>
    )
  }, [
    handleSubmit,
    lastLoginArea,
    last_login_ip,
    currentLoginArea,
    current_login_ip,
    renderTabs,
    t,
    isActived,
    loading,
    handleOpenServiceModel
  ])
}

// 已有验证
const HasConfirmSave = ({ extra, hideClick }) => {
  const { t } = useTranslation()
  const { values } = extra || {}
  const {
    phone,
    email,
    security_question,
    security_reminder,
    country_code,
    logged_key
  } = values || {}
  phone &&
    (() => {
      localStorage.setItem('phone', phone)
      localStorage.setItem('country_code', country_code)
    })()
  email &&
    (() => {
      localStorage.setItem('email', email)
    })()
  security_question &&
    (() => {
      localStorage.setItem('security_question', security_question)
      localStorage.setItem('security_reminder', security_reminder)
    })()
  logged_key &&
    (() => {
      localStorage.setItem('logged_key', logged_key)
    })()
  useEffect(() => {
    // 页面加载时清空之前的数据
    const clearStorageData = () => {
      localStorage.removeItem('phone')
      localStorage.removeItem('country_code')
      localStorage.removeItem('email')
      localStorage.removeItem('security_question')
      localStorage.removeItem('security_reminder')
      localStorage.removeItem('logged_key')
    }

    // 监听页面刷新和关闭事件
    const handleBeforeUnload = () => {
      clearStorageData()
    }

    // 添加事件监听器
    window.addEventListener('beforeunload', handleBeforeUnload)

    return () => {
      // 组件卸载时清理
      clearStorageData()
      // 移除事件监听器
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [
    country_code,
    email,
    logged_key,
    phone,
    security_question,
    security_reminder
  ])
  console.log('values222', phone, email, security_question)
  const Component = useMemo(
    () =>
      withSecurity({
        next: 'securityLoginWithOneItem',
        isControlTab: false,
        tabList: [
          {
            label: t('手机验证'),
            value: 'phone',
            confirm: phone
          },
          {
            label: t('邮箱验证'),
            value: 'email',
            confirm: email
          }
        ].filter(item => item.confirm),
        onSuccess: ({ props, values, formState }) => {
          hideClick()
          navigate('/')
          Toast.success('验证成功', 2)
        },
        onError: ({ error }) => {
          error && Toast.fail(error.message, 2)
        }
      })(FormUi),
    [t, email, phone, hideClick]
  )
  return useMemo(() => {
    return <Component extra={extra} hideClick={hideClick} />
  }, [extra, hideClick])
}

export default HasConfirmSave
