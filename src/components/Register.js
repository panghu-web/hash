import React, { useState, useEffect, useMemo } from 'react'
import styled from 'styled-components'
import { Form } from 'formik'
import { navigate, useLocation } from '@reach/router'
import { withRegisterForm } from 'components/Form/Register'
import { RegisterSchema } from 'schema/register'
import {
  Flex,
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Text,
  Button,
  ColumnFlex
} from 'components/El'
import FormField from 'components/FormField'
import HelpServer from 'components/HelpServer'
import * as queryString from 'query-string'
import { useTranslation } from 'react-i18next'
import { FadingCircle } from 'styled-spinkit'
import { Toast } from 'antd-mobile'
import { getLocalCache, removeLocalCache } from 'utils'
import Icon from 'components/IconFont2'
import { register } from 'slices/register'
import { useDispatch, useSelector } from 'react-redux'
import MessageModel from 'components/MessageModel'
import DetectionLoginStatusContent from 'components/PopupKitComponents/components/DetectionLoginStatusContent'
import { setVisible, setShowModal } from 'slices/ui'
import CONFIG from 'config'
import { LoginTop } from 'apps/hash/mobile/pages/Login'
import { TENANT_ID } from 'constants.js'
import useStartBehavior from 'hooks/useStartBehavior'

const IMAGES = {
  bg: require('../assets/register/bg.jpg'),
  checked: require('assets/icons/c.png'),
  unChecked: require('assets/icons/unc.png'),
  sxjt: require('assets/icons/sxjt.png'),
  tgIcon: require('assets/icons/tg_login.jpg'),
  bot_login_tutorial: require('assets//bot_login_tutorial.png'),
  loginBg: require('../apps/hash/mobile/assets/img/logo/loginBg.jpg'),
  text: require('../apps/hash/mobile/assets/img/logo/text.png'),
  android: require('../apps/hash/mobile/assets/img/logo/android.png'),
  lu_v6: require('../apps/hash/mobile/assets/img/logo/lu.v6.png'),
  lu_m8: require('../apps/hash/mobile/assets/img/logo/lu.m8.png')
}
const styleCommon = {
  height: 'auto',
  width: '88%',
  background: 'none'
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 20px 10px 60px;
  overflow: hidden;
  background: url(${IMAGES.loginBg}) no-repeat;
  background-size: contain;
`
const Desc = styled(CenterFlex)`
  height: auto;
  margin-bottom: 10px;
  color: #5180f6;
  font-size: 14px;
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

export const FormTab = () => {
  const { t } = useTranslation()
  const data = [
    {
      label: '登录',
      value: '/login'
    },
    {
      label: '注册',
      value: '/register'
    }
  ]
  return (
    <CenterFlex height="40px" borderRadius="6px" bg="#f2f7ff">
      {data.map((s, i) => {
        const active = window.location.pathname === s.value
        return (
          <CenterFlex
            fontSize="14px"
            borderRadius="6px"
            key={i}
            color={active ? '#fff' : '#575e71'}
            bg={active ? 'active' : '#E7EBF9'}
            active={active}
            onClick={() => {
              navigate(`${s.value}`)
            }}
          >
            {t(s.label)}
          </CenterFlex>
        )
      })}
    </CenterFlex>
  )
}

const RegisterForm = ({
  handleSubmit,
  values,
  errors,
  touched,
  isSubmitting,
  loading,
  ...props
}) => {
  const { t } = useTranslation()
  const location = useLocation()
  const address = location?.state?.address || ''
  const [active, setActive] = useState(false)
  const [showAddress, setShowAddress] = useState(Boolean(address))
  const { startLogin } = useStartBehavior()
  useEffect(() => {
    if (values.username && values.password && values.password1) {
      setActive(true)
    } else {
      setActive(false)
    }
  }, [values])
  return (
    <div style={{ position: 'relative', marginTop: '20px' }}>
      <img
        src={IMAGES[`lu_${TENANT_ID}`]}
        width={'100%'}
        style={{ borderRadius: '10px' }}
        alt=""
      />
      <Form
        onSubmit={handleSubmit}
        style={{
          width: '100%'
        }}
      >
        <StartFlex
          flexDirection="column"
          borderRadius="8px"
          padding="15px 10px 10px 10px"
          boxShadow="0 0 12px 0 #cfdff0"
          bg="#fff"
          style={{ position: 'relative', top: '-40px' }}
        >
          {/* <FormTab /> */}

          <FormField
            label={t('账户')}
            placeholder={t('请输入用户名')}
            name="username"
            type="text"
            errors={errors}
            touched={touched}
            icon="username"
          />

          <FormField
            label={t('密码')}
            placeholder={t('请输入密码')}
            name="password"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />

          <FormField
            label={t('确认密码')}
            placeholder={t('请再次输入密码')}
            name="password1"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />
          {/* <StartFlex margin="10px 0">
          <Text color="#575e71" fontSize="14px">
            已有账号？点击
            <Text
              onClick={() => startLogin()}
              color="#5180f6"
              fontSize="14px"
            >
              这里
            </Text>
            回到登录界面
          </Text>
        </StartFlex> */}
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
          {/* <FormField
          label={t('邮箱')}
          placeholder={t('请输入邮箱（选填）')}
          name="email"
          type="text"
          tips={t('（可用于找回密码）')}
          errors={errors}
          touched={touched}
          icon="email"
        /> */}
          <BetweenFlex height="40px" mt="5px">
            {/* <CenterFlex
            bg="#e1f1ff"
            color="active"
            fontSize="14px"
            width="48%"
            borderRadius="8px"
            onClick={() => {
              navigate('/hashGame?tab=尾数单双')
            }}
          >
            {t('试玩')}
          </CenterFlex> */}
            <SubmitButton disabled={isSubmitting} active={active}>
              {loading ? (
                <>
                  <CenterFlex width="18px" height="18px">
                    <FadingCircle size={16} color={'white'} />
                  </CenterFlex>
                  <Text fontSize="14px" color="white" ml="5px">
                    {t('注册中，请稍后')}...
                  </Text>
                </>
              ) : (
                <Text fontSize="14px" color={active ? 'white' : '#909fbb'}>
                  {t('注册')}
                </Text>
              )}
            </SubmitButton>
          </BetweenFlex>
          <Text
            fontSize="18px"
            color="#4080FF"
            style={{
              cursor: 'pointer',
              textDecoration: 'underline',
              textUnderlineOffset: '5px',
              marginLeft: 'auto',
              marginTop: '10px'
            }}
            onClick={() => {
              startLogin()
            }}
          >
            登录
          </Text>
          <CenterFlex style={{ gap: '15px' }} height={'auto'}>
            <Text
              fontSize="12px"
              color="active"
              style={{
                cursor: 'pointer'
              }}
              onClick={() => navigate('/')}
            >
              随便逛逛
            </Text>
            <Text fontSize={'12px'} color={'#cfdff0'}>
              {' '}
              |{' '}
            </Text>
            <CenterFlex width="auto">
              <HelpServer height="auto" />
            </CenterFlex>
          </CenterFlex>
        </StartFlex>
      </Form>
    </div>
  )
}

const RegisterContent = props => {
  const location = useLocation()
  const address = location?.state?.address || ''
  const Com = withRegisterForm({
    initialValues: {
      username: '',
      password: '',
      password1: '',
      address: address,
      email: '',
      line:
        queryString.parse(window.location.search)?.line ||
        window.sessionStorage.getItem('line') ||
        '',
      agent_code:
        queryString.parse(window.location.search)?.pid ||
        getLocalCache('red_packet')?.agent_code ||
        ''
    },
    validationSchema: RegisterSchema,
    next: 'register',
    onError: ({ error, props, values }) => {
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
      } else {
        error && Toast.fail(error.message, 2)
      }
    },
    onSuccess: ({ data, props, values }) => {
      const receiveLink = getLocalCache('red_receive')
      window.sessionStorage.removeItem('line')
      const link = '/'
      if (receiveLink) {
        removeLocalCache('red_receive')
        removeLocalCache('red_packet')
        navigate(receiveLink, {
          replace: true
        })
      } else {
        navigate(link, { replace: true })
        if (!values.address) {
          window.sessionStorage.setItem('isNewRegisterAndNoAddress', true)
          props?.dispatch &&
            props.dispatch(
              setShowModal({
                type: 'UnBindingAddress',
                extra: { entrance: 'register', noSecurityPassword: true }
              })
            )
        } else {
          // 已绑定未验证
          props.dispatch(
            setShowModal({
              type: 'PreBindingAddress',
              extra: {
                entrance: 'register',
                title: '验证地址',
                activeTab: '验证地址',
                hideTab: true,
                hideTitleTag: true,
                filledAddress: true,
                noSecurityPassword: true,
                values: { ...values }
              } // mine(个人中心)、register(注册)
            })
          )
        }
        Toast.success('注册成功', 1.5)
      }
    }
  })(RegisterForm)
  return useMemo(() => {
    return <Com {...props} />
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
// 检测到登录状态
const DetectionLoginStatusModal = () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'DetectionLoginStatus'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('温馨提示')}
      buttonShow={false}
      extra={extra}
      Contents={DetectionLoginStatusContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={styleCommon}
    />
  ) : null
}

const Register = () => {
  // const { t } = useTranslation()
  const { token } = useSelector(state => state.user)
  const dispatch = useDispatch()
  useEffect(() => {
    if (token !== '') {
      dispatch(
        setShowModal({
          type: 'DetectionLoginStatus'
        })
      )
    }
  }, [dispatch, token])
  return (
    <Layout>
      <LoginTop />
      <DetectionLoginStatusModal />
      {/* <CenterFlex margin="15px 0" style={{ gap: '10px' }}>
        <Img src={CONFIG.logo} width={'auto'} height={'36px'} />
        <CenterFlex flexDirection="column" width={'auto'}>
          <Text
            fontWeight={'bold'}
            color={'#4080ff'}
            fontSize={'24px'}
            style={{ whiteSpace: 'nowrap' }}
          >
            {CONFIG?.site_name}哈希
          </Text>
          <Text color={'#575e71'} fontSize={'16px'}>
            {CONFIG?.domain}
          </Text>
        </CenterFlex>
      </CenterFlex> */}
      {/* <FormHeader title={t('注册账户')} /> */}
      <RegisterContent />
      <ColumnFlex margin="10px 0" height="auto">
        <Text color="#909FBB" fontSize="10px">
          "{CONFIG?.site_name}娱乐"所属和经营 注册地址:
          <Text
            fontSize="10px"
            onClick={() => navigate(window.location.origin)}
            color="#4080ff"
          >
            {window.location.origin}
          </Text>
        </Text>
        <Text color="#909FBB" fontSize="10px">
          {CONFIG?.site_name}娱乐 © 版权所有 侵权必究
        </Text>
      </ColumnFlex>
    </Layout>
  )
}

export default Register
