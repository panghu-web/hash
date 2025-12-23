import React, { useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'
import { navigate, useLocation } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { FadingCircle } from 'styled-spinkit'
import { Toast } from 'antd-mobile'
import FormField from 'components/FormField'
import { CenterFlex, StartFlex, Text, Button, Flex, Img } from 'components/El'
import { getLocalCache, removeLocalCache } from 'utils'
import Icon from 'components/IconFont2'
import Service from 'components/Service'
import * as queryString from 'query-string'
import { RegisterSchema } from 'schema'
import { register } from 'slices/register'
import { withRegisterForm } from 'components/Form/Register'
import { useDispatch, useSelector } from 'react-redux'
import MessageModel from 'components/MessageModel'
import DetectionLoginStatusContent from 'components/PopupKitComponents/components/DetectionLoginStatusContent'
import { setVisible, setShowModal } from 'slices/ui'
import CONFIG from 'config'
import Logo from 'components/Logo'
import { TENANT_ID } from 'constants.js'
import useStartBehavior from 'hooks/useStartBehavior'

// import useTgAuth from 'hooks/useTgAuth'

const styleCommon = {
  height: 'auto',
  width: '88%',
  background: 'none'
}

const IMAGES = {
  checked: require('assets/icons/c.png'),
  unChecked: require('assets/icons/unc.png'),
  sxjt: require('assets/icons/sxjt.png'),
  tgIcon: require('assets/icons/tg_login.jpg'),
  bot_login_tutorial: require('assets//bot_login_tutorial.png'),
  login: require('../assets/img/login/login.jpg'),
  text: require('../assets/img/login/text.png'),
  android: require('../assets/img/login/android.png'),
  bg_v6: require('../assets/img/login/bg.v6.png'),
  bg_m8: require('../assets/img/login/bg.m8.png')
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: url(${IMAGES.login});
  background-size: 100% 100%;
  padding-top: 180px;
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

// 登录表单 formik
const RegisterForm = ({
  handleSubmit,
  setFieldValue,
  values,
  errors,
  touched,
  isSubmitting,
  loading,
  ...props
}) => {
  const location = useLocation()
  const address = location?.state?.address || ''

  const [showAddress, setShowAddress] = useState(Boolean(address))

  const { t } = useTranslation()
  const [active, setActive] = useState(false)
  // const { authTg } = useTgAuth()
  const { startLogin } = useStartBehavior()
  useEffect(() => {
    if (values.username && values.password && values.password1) {
      setActive(true)
    } else {
      setActive(false)
    }
  }, [values])
  useEffect(() => {
    const value = JSON.parse(localStorage.getItem('c'))
    const up = JSON.parse(localStorage.getItem('up'))
    if (value?.checked) {
      setFieldValue('username', up?.username || '')
      setFieldValue('password', up?.password || '')
    }
  }, [location, setFieldValue])
  return (
    <Form onSubmit={handleSubmit}>
      <StartFlex flexDirection="column" borderRadius="8px" padding="10px 0">
        <StartFlex margin="5px 0">
          <Text color="#575e71" fontSize="14px">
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
          <Text color="#575e71" fontSize="14px">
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
          <Text color="#575e71" fontSize="14px">
            确认密码
          </Text>
        </StartFlex>
        <FormField
          label={t('密码')}
          placeholder={t('请输入密码')}
          name="password1"
          type="password"
          errors={errors}
          touched={touched}
          icon="password"
        />
        {/* <StartFlex margin="5px 0">
          <Text color="#575e71" fontSize="14px">
            {t('已有账号')}? {t('点击')}
            <Text
              color="#5080F6"
              fontSize="14px"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                startLogin()
              }}
            >
              {t('登录')}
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

        <CenterFlex height="40px" mt="5px" style={{ gap: '10px' }}>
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
        </CenterFlex>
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
        {/*<OtherLoginContent />*/}
        {/*<HelpServer mt="10px" />*/}
      </StartFlex>
    </Form>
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
      line: queryString.parse(window.location.search)?.line || window.sessionStorage.getItem('line') ||'',
      agent_code:
        queryString.parse(window.location.search)?.pid ||
        getLocalCache('red_packet')?.agent_code ||
        ''
    },
    next: 'register',
    validationSchema: RegisterSchema,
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
      } else if ([40060, 40061].includes(error?.code)) {
        props.dispatch(
          setShowModal({
            type: 'InitialBindingModal',
            extra: { values, hasPwd: [40061].includes(error?.code) }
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

const TextTitle = ({ t1, t2 }) => {
  return (
    <CenterFlex style={{ gap: '10px' }} justifyContent={'flex-start'}>
      <Text fontSize={'24px'} color={'#575e71'}>
        {t1}
      </Text>
      <Text fontSize={'24px'} color={'#6476a0'}>
        {t2}
      </Text>
    </CenterFlex>
  )
}

const LoginBlock = styled.div`
  width: 358px;
  height: auto;
  background: #fff;
  border-radius: 8px;
  padding: 30px;
`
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
            fontSize="16px"
            borderRadius="6px"
            key={i}
            color={active ? '#fff' : '#575e71'}
            bg={active ? 'active' : '#E7EBF9'}
            style={{
              cursor: 'pointer'
            }}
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

export default () => {
  // function addFavorite(sURL, sTitle) {
  //   try {
  //     window.external.addFavorite(sURL, sTitle)
  //   } catch (e) {
  //     try {
  //       window.sidebar.addPanel(sTitle, sURL, '')
  //     } catch (e) {
  //       alert('加入收藏失败，请使用Ctrl+D进行添加')
  //     }
  //   }
  // }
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
      <DetectionLoginStatusModal />

      <CenterFlex style={{ gap: '200px' }}>
        <CenterFlex
          flexDirection="column"
          width={'auto'}
          justifyContent={'flex-start'}
          style={{ gap: '70px', alignItems: 'baseline' }}
        >
          <CenterFlex
            width="auto"
            style={{
              gap: '10px',
              justifyContent: 'flex-start',
              alignItems: 'center'
            }}
          >
            <Img src={CONFIG.logo} width="auto" height="60px" />
            <CenterFlex flexDirection="column" width={'auto'}>
              <Text
                fontWeight={'bold'}
                color={'#4080ff'}
                fontSize={'36px'}
                style={{ whiteSpace: 'nowrap', lineHeight: '42px' }}
              >
                {CONFIG.site_name}哈希
              </Text>
              <Text color={'#575e71'} fontSize={'18px'}>
                {CONFIG.domain?.toLocaleUpperCase?.()}
              </Text>
            </CenterFlex>
          </CenterFlex>
          <img src={IMAGES.text} alt="" />
          <CenterFlex flexDirection="column" justifyContent={'flex-start'}>
            <TextTitle t1={'公平'} t2={'赔率1:10 行业最高'} />
            <TextTitle t1={'公开'} t2={'哈希结果 实时可查'} />
            <TextTitle t1={'安全'} t2={'中奖资金 自动秒赔'} />
          </CenterFlex>
          <img src={IMAGES[`bg_${TENANT_ID}`]} alt="" />
          <CenterFlex
            flexDirection="column"
            justifyContent={'flex-start'}
            style={{ alignItems: 'baseline' }}
          >
            <Text fontSize={'18px'}>
              {CONFIG.site_name}娱乐所属和经营 注册地址：
              <span style={{ color: '#4080ff' }}>{CONFIG.domain}</span>
            </Text>
            <Text fontSize={'18px'}>
              {CONFIG.site_name}娱乐 © 版权所有 侵权必究
            </Text>
          </CenterFlex>
        </CenterFlex>

        <LoginBlock>
          <CenterFlex height="auto" padding="10px 0">
            <Logo width="auto" height="26px" />
          </CenterFlex>
          {/* <FormTab /> */}
          {/* <CenterFlex style={{ alignItems: 'flex-start' }} height={'auto'}>
            <Text
              fontSize={'16px'}
              color={'#575e71'}
              style={{ padding: '0 20px' }}
            >
              注册账号
            </Text>
          </CenterFlex> */}

          <RegisterContent />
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
              <Service height="auto" />
            </CenterFlex>
          </CenterFlex>
          {/*<LoginContent />*/}
          {/*<BotTutorial />*/}
        </LoginBlock>
      </CenterFlex>
    </Layout>
  )
}
