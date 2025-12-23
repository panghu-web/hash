import React, { useCallback, useMemo, useState } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { Field, Form, ErrorMessage } from 'formik'
import { navigate } from '@reach/router'
import withIconField from 'hoc/withIconField'
import {
  CenterFlex,
  BetweenFlex,
  Text,
  ColumnFlex,
  SubmitButton
} from 'components/El'
import { getLocalCache, removeLocalCache } from 'utils'
import withLogin from 'hoc/withLogin'
import { getVerifyGoogleSchema } from 'schema/login'
import { setShowModal } from 'slices/ui'
import { EmailFormUi, PhoneFormUi } from './FormUi'
import { FadingCircle } from 'styled-spinkit'

const Layout = styled(CenterFlex)`
  position: relative;
  height: auto;
  margin-top: 15px;
`
const Fields = styled(Field)`
  border: 1px solid #e7ebf9;
  background: #fff;
  height: 40px;
  width: 100%;
  border-radius: 8px;
  padding: 0 10px;
  box-sizing: border-box;
  font-size: 12px;
  color: #333;
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
`
const ErrorText = styled.div`
  color: #ff3636;
  position: absolute;
  bottom: -16px;
  left: 0;
  font-size: 12px;
`

const TextField = withIconField(Fields)

const CodeForm = ({
  handleSubmit,
  setFieldValue,
  loading,
  changeNextTab,
  tab,
  values,
  errors,
  touched,
  phone,
  email
}) => {
  const { t } = useTranslation()

  const active = useMemo(() => {
    return !loading && !Object.keys(errors).length
  }, [loading, errors])
  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        padding="0 15px 15px 15px"
        style={{
          gap: '10px'
        }}
      >
        {tab === 'google' && (
          <ColumnFlex margin="5px 0" style={{ position: 'relative' }}>
            <BetweenFlex height="auto" margin="5px 0">
              <Text>谷歌验证码</Text>
              {changeNextTab && (
                <Text
                  color="active"
                  fontSize="12px"
                  onClick={() => {
                    changeNextTab()
                  }}
                >
                  无法使用谷歌验证码?
                </Text>
              )}
            </BetweenFlex>
            <Field
              name="google_code"
              component={TextField}
              placeholder={'请输入谷歌验证码'}
              type="text"
              icon="copy"
              onPaste={text => setFieldValue('google_code', text)}
            />
            <ErrorMessage component={ErrorText} name={'google_code'} />
          </ColumnFlex>
        )}
        {tab === 'phone' && (
          <PhoneFormUi
            setConfirmTab={changeNextTab}
            t={t}
            values={values}
            errors={errors}
            touched={touched}
            setFieldValue={setFieldValue}
            disabled={true}
            isLogin={false}
            phone={phone}
          />
        )}
        {tab === 'email' && (
          <EmailFormUi
            setConfirmTab={changeNextTab}
            t={t}
            values={values}
            errors={errors}
            touched={touched}
            setFieldValue={setFieldValue}
            disabled={true}
            isLogin={false}
            email={email}
          />
        )}

        <SubmitButton
          disabled={loading || Object.keys(errors).length > 0}
          active={active}
          style={{ height: '40px' }}
        >
          {loading ? (
            <>
              <CenterFlex width="18px" height="18px">
                <FadingCircle size={16} color={'white'} />
              </CenterFlex>
              <Text fontSize="14px" color="white" ml="5px">
                {t('登录中')}
                {t('请稍后')}...
              </Text>
            </>
          ) : (
            <Text fontSize="14px" color={active ? 'white' : '#909fbb'}>
              {t('登录')}
            </Text>
          )}
        </SubmitButton>
      </CenterFlex>
    </Form>
  )
}

const AuthenticatorCom = props => {
  const { values, onClose } = props
  const { key, value = {} } = values || {}
  console.log(value, values, 'value')
  const {
    username,
    password,
    phone = undefined,
    email = undefined,
    country_code = undefined
  } = value || {}
  const [tab, setTab] = useState('google')

  const tabs = {
    google: {
      initialValues: {
        google_code: '',
        login_key: key || '',
        username: username || undefined,
        password: password || undefined,
        ...(phone && { phone: phone }),
        ...(email && { email: email }),
        ...(country_code && { country_code: country_code })
      }
    },
    phone: {
      initialValues: {
        phone_code: '',
        login_key: key || '',
        username: username || undefined,
        password: password || undefined,
        phone: phone || undefined
      }
    },
    email: {
      initialValues: {
        email_code: '',
        login_key: key || '',
        username: username || undefined,
        password: password || undefined,
        email: email || undefined
      }
    }
  }

  const changeNextTab = useCallback(() => {
    // 如果手机号和邮箱都不存在，提示并返回
    if (!phone && !email) {
      Toast.fail('当前并未绑定其他登录方式', 2)
      return undefined
    }

    if (tab === 'google') {
      if (phone) {
        setTab('phone')
      } else if (email) {
        setTab('email')
      }
    } else if (tab === 'phone') {
      if (email) {
        setTab('email')
      } else {
        setTab('google')
      }
    } else if (tab === 'email') {
      setTab('google')
    }
  }, [tab, phone, email])

  const currentTab = tabs[tab]

  const Com = withLogin({
    initialValues: currentTab.initialValues,
    next: 'login',
    validationSchema: getVerifyGoogleSchema(
      Object.keys(currentTab.initialValues)
    ),
    onSuccess: ({ data }) => {
      onClose && onClose()
      const receiveLink = getLocalCache('red_receive')

      Toast.success('登录成功', 1.5)
      setTimeout(() => {
        if (receiveLink) {
          removeLocalCache('red_receive')
          removeLocalCache('red_packet')
          navigate(receiveLink, {
            replace: true
          })
        } else {
          data.is_temp_pwd_user
            ? navigate('/user/change_old_password')
            : navigate('/')
        }
      }, 1000)
    },
    onError: ({ props, error }) => {
      if (error?.code === 40045) {
        Toast.fail(error?.message || '谷歌验证码错误', 2)
      } else if ([40034, 40064].includes(error?.code)) {
        const {
          security_key = '',
          security_question = '',
          security_reminder = ''
        } = error?.extra || []
        props.dispatch(
          setShowModal({
            type: 'ForceUpdateModal',
            extra: {
              values: {
                username: values.username,
                password: values.password
              },
              security_key,
              security_question,
              security_reminder,
              isEnabledGoogle: true,
              isRiskAccount: error?.code === 40034
            }
          })
        )
      } else {
        Toast.fail(error?.message || '处理失败', 2)
      }
    }
  })(CodeForm)
  return useMemo(() => {
    return (
      <Com
        {...props}
        changeNextTab={changeNextTab}
        tab={tab}
        phone={phone}
        email={email}
      />
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [changeNextTab, tab])
}

const GoogleAuthenticator = props => {
  return (
    <Layout>
      <AuthenticatorCom {...props} />
    </Layout>
  )
}
export default GoogleAuthenticator
