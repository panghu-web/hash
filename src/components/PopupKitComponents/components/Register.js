/* eslint-disable no-restricted-globals */
import React, { useEffect, useMemo, useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import {
  CenterFlex,
  Text,
  Button,
  BetweenFlex,
  StartFlex,
  ColumnFlex,
  Img,
  Flex
} from 'components/El'
import Logo from 'components/Logo'
import styled from 'styled-components'
import { Form } from 'formik'
import FormField from 'components/FormField'
import { FadingCircle } from 'styled-spinkit'
import withRegister from 'hoc/withRegister'
import {
  EmailRegisterSchema,
  PhoneRegisterSchema,
  RegisterSchema
} from 'schema'
import 'antd/es/select/style/css'
import { useDispatch } from 'react-redux'
import { setShowModal } from 'slices/ui'
import QuickLogin from './QuickLogin'
import { useLocation } from '@reach/router'
import {
  getLocalCache,
  removeLocalCache,
  clearLocalStorageByRegex
} from 'utils'
import { navigate } from '@reach/router'
import { Toast } from 'antd-mobile'
import { register } from 'slices/register'
import { EmailFormUi, PhoneFormUi } from './FormUi'
import html2canvas from 'html2canvas'
import RegisterCard from './RegisterCard'
import * as queryString from 'query-string'
import useTencentCaptcha from 'hooks/useTencentCaptcha'
import Icon from 'components/IconFont2'

const IMAGES = {
  success: require('assets/register/success.png'),
  successBottom: require('assets/register/registerSuccessBottom.jpg')
}

const ScrollView = styled.div`
  flex-direction: column;
  width: 100%;
  max-height: calc(70vh);
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
`
const Desc = styled(CenterFlex)`
  height: auto;
  margin-bottom: 10px;
  color: #5180f6;
  font-size: 14px;
  cursor: pointer;
  &::before {
    content: '';
    display: block;
    width: 85px;
    height: 1px;
    background-color: #5180f6;
  }
  &::after {
    content: '';
    display: block;
    width: 85px;
    height: 1px;
    background-color: #5180f6;
  }
`
const TabContainer = styled(BetweenFlex)`
  max-width: 80%;

  height: auto;
  background: transparent;
`

const TabItem = styled(Text)`
  height: 100%;
  font-size: 16px;
  color: ${props => (props.active ? '#5180f6' : '#909fbb')};
  border-bottom: ${props => (props.active ? '2px solid #5180f6' : 'none')};
  cursor: pointer;
  transition: all 0.1s;
  :hover {
    color: #5180f6;
  }
`

const SubmitButton = styled(Button).attrs({ type: 'submit' })`
  width: 100%;
  height: 100%;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${p => p.theme.colors.active};
  ${p =>
    !p.active &&
    `
    background:#c5cee0;
  `}
`

// 账号注册
const AccountRegister = ({
  t,
  errors,
  touched,
  isSubmitting,
  loading,
  active,
  ...props
}) => {
  return useMemo(() => {
    return (
      <ColumnFlex borderRadius="8px" padding="10px 0">
        <StartFlex margin="5px 0">
          <Text color="#6476a0" fontSize="14px">
            账号
          </Text>
        </StartFlex>
        <FormField
          label={t('账户')}
          placeholder={t('请输入用户名')}
          name="username"
          type="text"
          errors={errors}
          touched={touched}
          icon="username"
        />
        <StartFlex margin="5px 0">
          <Text color="#6476a0" fontSize="14px">
            密码
          </Text>
        </StartFlex>
        <FormField
          label={t('密码')}
          placeholder={t('请输入密码')}
          name="password"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        <StartFlex margin="5px 0">
          <Text color="#6476a0" fontSize="14px">
            确认密码
          </Text>
        </StartFlex>
        <FormField
          label={t('确认密码')}
          placeholder={t('请再次输入密码')}
          name="password1"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
      </ColumnFlex>
    )
  }, [errors, touched, t])
}

// 注册成功
const SuccessRegister = ({ values, domain = location?.href, hideClick }) => {
  const { username, password } = values || {}
  const cardRef = React.useRef(null)

  const handleSaveImage = async () => {
    try {
      const element = cardRef.current
      if (!element) return

      const canvas = await html2canvas(element, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        useCORS: true
      })

      const link = document.createElement('a')
      link.download = `v6hash_account_${username}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
      Toast.success('保存成功', 1.5)
    } catch (error) {
      console.error('Save image error:', error)
      Toast.fail('保存失败', 1.5)
    }
  }

  return (
    <ColumnFlex
      style={{
        gap: '10px'
      }}
    >
      <ColumnFlex
        style={{
          gap: '10px',
          background: '#fff'
        }}
      >
        <Img
          src={IMAGES.success}
          alt="注册成功"
          style={{ width: '30%', height: 'auto' }}
        />
        <StartFlex
          flexDirection="column"
          alignItems="flex-start"
          style={{
            borderBottom: '1px solid #e7ebf9',
            padding: '5px 0',
            width: '100%'
          }}
        >
          <Text>账号</Text>
          <Text color="active">{username}</Text>
        </StartFlex>
        <StartFlex
          flexDirection="column"
          alignItems="flex-start"
          style={{
            borderBottom: '1px solid #e7ebf9',
            padding: '5px 0',
            width: '100%'
          }}
        >
          <Text>密码</Text>
          <Text color="active">{password}</Text>
        </StartFlex>
        <StartFlex
          flexDirection="column"
          alignItems="flex-start"
          style={{
            borderBottom: '1px solid #e7ebf9',
            padding: '5px 0',
            width: '100%'
          }}
        >
          <Text>域名</Text>
          <Text color="active">{domain}</Text>
        </StartFlex>
      </ColumnFlex>

      <BetweenFlex
        style={{
          gap: '10px'
        }}
      >
        <Button
          bg="#f6f9fe"
          color="#909fbb"
          type="button"
          onClick={() => {
            navigator.clipboard.writeText(
              `v6哈希\n账号:${username}\n密码:${password}\n域名:${domain}`
            )
            Toast.success('复制成功', 1.5)
          }}
        >
          复制账号
        </Button>
        <Button
          bg="#e1f1ff"
          color="active"
          type="button"
          onClick={handleSaveImage}
        >
          保存图片
        </Button>
      </BetweenFlex>
      <Img
        src={IMAGES.successBottom}
        alt="注册成功"
        onClick={() => {
          hideClick && hideClick()
          navigate('/user/recharge')
        }}
        style={{ width: '100%', height: 'auto' }}
      />
      <RegisterCard ref={cardRef} values={values} domain={domain} />
    </ColumnFlex>
  )
}

// 注册
const RegisterContent = withRegister(props => {
  const { activeTab, registeType } = props
  const FieldItem = registeType[activeTab]
  const initialValues = FieldItem.initialValues

  const handleSuccess = useCallback(
    (...args) => {
      FieldItem.onSuccess && FieldItem.onSuccess(...args)
      // hideClick && hideClick()
    },
    [FieldItem]
  )

  const handleError = useCallback(
    (...args) => {
      FieldItem.onError && FieldItem.onError(...args)
    },
    [FieldItem]
  )

  return {
    ...FieldItem,
    initialValues,
    onSuccess: handleSuccess,
    onError: handleError
  }
})(
  ({
    handleSubmit,
    setFieldValue,
    values,
    errors,
    touched,
    isSubmitting,
    loading,
    activeTab,
    dispatch,
    setActiveTab,
    ...props
  }) => {
    const { t } = useTranslation()
    const [active, setActive] = useState(false)
    const FormUi = useMemo(() => {
      const CurrentForm = props.registeType[activeTab].form
      const address = location?.state?.address || ''

      const [showAddress, setShowAddress] = useState(Boolean(address))
      return (
        <Form
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            width: '100%'
          }}
          onSubmit={handleSubmit}
        >
          <CurrentForm
            t={t}
            errors={errors}
            touched={touched}
            isSubmitting={isSubmitting}
            loading={loading}
            active={active}
            values={values}
            setFieldValue={setFieldValue}
            event="verified"
            {...props}
          />
          <Desc onClick={() => setShowAddress(!showAddress)}>
            &nbsp;&nbsp;
            {showAddress ? t('收起选填项') : t('展开选填项')}
            &nbsp;
            <Icon
              className={
                showAddress
                  ? 'icon-chevron_down_double_fill'
                  : 'icon-chevron_top_double_fill'
              }
              color="#5180f6"
              style={{ fontSize: 12, marginTop: 1 }}
            />
            &nbsp;&nbsp;
          </Desc>
          {showAddress && (
            <>
              <FormField
                label={t('TRC20钱包')}
                placeholder={t('请输入TRC20地址（选填）')}
                name="address"
                type="text"
                errors={errors}
                touched={touched}
                icon="address"
              />
              <Flex height="auto" mb="10px">
                <Icon
                  className={'icon-jdg'}
                  color="#ff3636"
                  style={{ fontSize: 12, marginTop: 1 }}
                />
                <Text color="#575e71" fontSize="12px" lineHeight="18px">
                  &ensp;{t('请确保您填写的TRC20地址是')}
                  <Text color="#ff3636" fontSize="12px" lineHeight="18px">
                    {t('【去中心化冷钱包】')}
                  </Text>
                  <Text color="#575e71" fontSize="12px" lineHeight="18px">
                    {t('，不能填写')}
                  </Text>
                  <Text color="#ff3636" fontSize="12px" lineHeight="18px">
                    {t('【交易所热钱包】')}
                  </Text>
                  <Text color="#575e71" fontSize="12px" lineHeight="18px">
                    {t('的地址')}
                  </Text>
                </Text>
              </Flex>
            </>
          )}
          {activeTab !== 'success' && (
            <>
              <ColumnFlex
                style={{
                  gap: '10px'
                }}
              >
                <SubmitButton
                  disabled={isSubmitting || Object.keys(errors).length > 0}
                  active={active}
                  style={{ height: '40px' }}
                >
                  {loading ? (
                    <>
                      <CenterFlex width="18px" height="18px">
                        <FadingCircle size={16} color={'white'} />
                      </CenterFlex>
                      <Text fontSize="14px" color="white" ml="5px">
                        {t('注册中')}
                        {t('请稍后')}...
                      </Text>
                    </>
                  ) : (
                    <Text fontSize="14px" color={active ? 'white' : '#909fbb'}>
                      {t('注册')}
                    </Text>
                  )}
                </SubmitButton>

                <Button
                  disabled={isSubmitting}
                  active={active}
                  background="#e1f1ff"
                  color="active"
                  style={{ height: '40px' }}
                  type="button"
                  onClick={() => {
                    dispatch(
                      setShowModal({
                        type: 'Login',
                        extra: {}
                      })
                    )
                  }}
                >
                  <Text fontSize="14px" color={'active'}>
                    {t('前往登录')}
                  </Text>
                </Button>
              </ColumnFlex>
              <QuickLogin t={t} />
            </>
          )}
        </Form>
      )
    }, [
      props,
      activeTab,
      errors,
      handleSubmit,
      t,
      touched,
      isSubmitting,
      loading,
      active,
      values,
      setFieldValue,
      dispatch
    ])

    useEffect(() => {
      // 激活条件
      if (activeTab === 'account') {
        setActive(
          !!(
            values.username &&
            values.password &&
            values.password1 &&
            !Object.keys(errors).length
          )
        )
      } else if (activeTab === 'phone') {
        setActive(
          !!(values.phone && values.phone_code && !Object.keys(errors).length)
        )
      } else if (activeTab === 'email') {
        setActive(
          !!(values.email && values.email_code && !Object.keys(errors).length)
        )
      }
    }, [values, activeTab, errors])

    return FormUi
  }
)

const Register = ({ hideClick }) => {
  const { t } = useTranslation()
  const { showCaptcha, initCaptcha } = useTencentCaptcha()
  const [activeTab, setActiveTab] = useState('account')

  const dispatch = useDispatch()
  const location = useLocation()
  const address = location?.state?.address || ''
  const [values, setValues] = useState({})
  const onError = ({ error, props, values }) => {
    if (error?.code === 40039) {
      props?.dispatch &&
        props.dispatch(
          setShowModal({
            type: 'Code40039Modal',
            extra: { values, trans_type: 'find_user' }
          })
        )
    } else if (error?.code === 40038) {
      props.dispatch(
        setShowModal({
          type: 'PreBindingAddress',
          extra: {
            values,
            entrance: 'register',
            title: '验证地址',
            activeTab: '验证地址',
            trans_type: 'new_address',
            hideTab: true,
            noSecurityPassword: true,
            filledAddress: true,
            isCallback: true,
            unLogin: true,
            hasVerification: true, // 转账投注过的地址需先验证
            onOk: () => {
              props
                .dispatch(register(values))
                .then(() => {
                  navigate('/user/binding_success', {
                    replace: true,
                    state: { entrance: 'register' }
                  })
                  // navigate('/user/home', { replace: true })
                  Toast.success('注册成功', 1.5)
                })
                .catch(error => {
                  error && Toast.fail(error.message, 2)
                })
            }
          }
        })
      )
    } else if ([40060].includes(error?.code)) {
      props.dispatch(
        setShowModal({
          type: 'InitialBindingModal',
          extra: { values }
        })
      )
    } else if ([40061].includes(error?.code)) {
      props.dispatch(
        setShowModal({
          type: 'InitialBindingPasswordModal',
          extra: { values }
        })
      )
    } else if (error?.code === 40091) {
      initCaptcha()
      Toast.fail(error?.message || '处理失败', 2)
    } else {
      error && Toast.fail(error.message, 2)
    }
  }
  const onSuccess = ({ data, props, values }) => {
    clearLocalStorageByRegex(
      /TrendChart|ChaseNumberCode|GAME|GROUP|PAGE_TAB|historySelectedData|HashLotteryShopCart/
    )
    const receiveLink = getLocalCache('red_receive')

    if (receiveLink) {
      removeLocalCache('red_receive')
      removeLocalCache('red_packet')
      navigate(receiveLink, {
        replace: true
      })
    } else {
      setValues(data)
      setActiveTab('success')
      Toast.success('注册成功', 1.5)
    }
  }

  const sameValues = useMemo(() => {
    return {
      line:
        queryString.parse(window.location.search)?.line ||
        window.sessionStorage.getItem('line') ||
        '',
      address: address
    }
  }, [address])

  // 注册类型
  const registeType = useMemo(() => {
    return {
      account: {
        name: 'account',
        label: '账号注册',
        form: AccountRegister,
        initialValues: {
          username: '',
          password: '',
          password1: '',
          ...sameValues
        },
        next: 'account',
        beforeSubmitPromise: showCaptcha,
        validationSchema: RegisterSchema,
        onError,
        onSuccess
      },
      phone: {
        name: 'phone',
        label: '手机注册',
        form: PhoneFormUi,
        initialValues: {
          phone: '',
          phone_code: '',
          password: '',
          password1: '',
          ...sameValues
        },
        validationSchema: PhoneRegisterSchema,
        next: 'phone',
        beforeSubmitPromise: showCaptcha,
        onError,
        onSuccess
      },
      email: {
        name: 'email',
        label: '邮箱注册',
        form: EmailFormUi,
        initialValues: {
          email: '',
          email_code: '',
          password: '',
          password1: '',
          ...sameValues
        },
        validationSchema: EmailRegisterSchema,
        next: 'email',
        beforeSubmitPromise: showCaptcha,
        onError,
        onSuccess
      },
      success: {
        name: 'success',
        label: '注册成功',
        form: props => (
          <SuccessRegister values={values} hideClick={hideClick} {...props} />
        ),
        notHasLabel: true,
        initialValues: values
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hideClick, sameValues, showCaptcha, values, initCaptcha])
  return useMemo(
    () => (
      <CenterFlex flexDirection="column" padding="0 15px">
        <Logo width="28px" height="auto" fontSize="20px" />
        <TabContainer marginTop="15px">
          {activeTab !== 'success' &&
            Object.values(registeType)
              .filter(item => !item.notHasLabel)
              .map(item => (
                <TabItem
                  key={item.name}
                  active={activeTab === item.name}
                  onClick={() => {
                    setActiveTab(item.name)
                  }}
                >
                  {t(item.label)}
                </TabItem>
              ))}
        </TabContainer>
        <ScrollView>
          <RegisterContent
            registeType={registeType}
            setActiveTab={setActiveTab}
            activeTab={activeTab}
            dispatch={dispatch}
            values={values}
            entrancePage="Register"
            hideClick={hideClick}
          />
        </ScrollView>
      </CenterFlex>
    ),
    [activeTab, registeType, dispatch, values, hideClick, t]
  )
}

export default Register
