import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { navigate, useLocation } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { Form } from 'formik'
import { FadingCircle } from 'styled-spinkit'
import { Toast } from 'antd-mobile'
import withLogin from 'hoc/withLogin'
import { LoginSchema } from 'schema/login'
import FormField from 'components/FormField'
import {
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Img,
  Text,
  Button,
  ColumnFlex
} from 'components/El'
import { setLocalCache, getLocalCache, removeLocalCache } from 'utils'
import { setShowModal } from 'slices/ui'
// import { t } from 'i18next'
import { useSelector } from 'react-redux'
import CONFIG from 'config'
// import { FormTab } from 'components/Register'
import { TENANT_ID } from 'constants.js'
import Service from 'components/Service'
import useStartBehavior from 'hooks/useStartBehavior'

const IMAGES = {
  checked: require('assets/icons/c.png'),
  unChecked: require('assets/icons/unc.png'),
  sxjt: require('assets/icons/sxjt.png'),
  tgIcon: require('assets/icons/tg_login.jpg'),
  bot_login_tutorial: require('assets//bot_login_tutorial.png'),
  loginBg: require('../assets/img/logo/loginBg.jpg'),
  text: require('../assets/img/logo/text.png'),
  android: require('../assets/img/logo/android.png'),
  lu_v6: require('../assets/img/logo/lu.v6.png'),
  lu_m8: require('../assets/img/logo/lu.m8.png')
}
const TgLogin = styled.div`
  display: flex;
  // border: 1px solid #6476a0;
  border-radius: 8px;
  justify-content: center;
  align-items: center;
  // width: 100%;
  height: 40px;
  line-height: 40px;
`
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
// const Desc = styled(CenterFlex)`
//   height: auto;
//   margin-bottom: 10px;
//   color: #5180f6;
//   font-size: 14px;
//   &::before {
//     content: '';
//     display: block;
//     width: 85px;
//     height: 1px;
//     background-color: #5180f6;
//   }
//   &::after {
//     content: '';
//     display: block;
//     width: 85px;
//     height: 1px;
//     background-color: #5180f6;
//   }
// `
const SubmitButton = styled(Button).attrs({ type: 'submit' })`
  width: 100%;
  height: 40px;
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

// const BorderButton = styled.div`
//   width: 100%;
//   height: 100%;
//   border-radius: 8px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   border: 1px solid ${p => p.theme.colors.active};
// `

const Word = ({ setFieldValue }) => {
  const { t } = useTranslation()
  const value = getLocalCache('c')
  const [checked, setChecked] = useState(Boolean(value))
  const c = {
    checked: true
  }
  useEffect(() => {
    if (value && value.checked) {
      setChecked(true)
    }
    checked && setLocalCache('c', c)
  }, [value, c, checked])
  return (
    <BetweenFlex height="14px">
      <StartFlex
        width="auto"
        onClick={() => {
          setChecked(!checked)
          if (checked) {
            removeLocalCache('c')
            removeLocalCache('up')
            removeLocalCache('info')
            setFieldValue('username', '')
            setFieldValue('password', '')
          } else {
            setLocalCache('c', c)
          }
        }}
      >
        <Img
          src={checked ? IMAGES.checked : IMAGES.unChecked}
          width="14px"
          height="auto"
        />
        <Text fontSize="14px" color="#575e71" ml="3px" lineHeight="14px">
          {t('记住密码')}
        </Text>
      </StartFlex>
      <Text
        fontSize="14px"
        lineHeight="14px"
        color="active"
        onClick={() => {
          navigate('/securityRetrieveAccount')
        }}
      >
        {t('忘记账号')}
      </Text>
      <Text
        fontSize="14px"
        lineHeight="14px"
        color="active"
        onClick={() => {
          navigate('/change_password')
        }}
      >
        {t('忘记密码?')}
      </Text>
    </BetweenFlex>
  )
}

const Description = () => {
  return (
    <CenterFlex flexDirection="column">
      {/* <CenterFlex height="40px" mt="15px">
        <BorderButton
          onClick={() => navigate('/help/related_software_download')}
        >
          <Text fontSize="14px" color={'#5180f6'}>
            <Img
              src={IMAGES.android}
              width="16px"
              height="16px"
              style={{ verticalAlign: 'bottom', paddingRight: '5px' }}
            />
            {t('APP下载')}
          </Text>
        </BorderButton>
      </CenterFlex> */}
      <CenterFlex
        style={{ alignItems: 'flex-start', marginTop: '15px' }}
        height={'auto'}
      >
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
        {/*<Text fontSize={'16px'} color={'#cfdff0'}>*/}
        {/*  {' '}*/}
        {/*  |{' '}*/}
        {/*</Text>*/}
        {/*<Text fontSize={'14px'} color={'#575e71'} style={{ padding: '0 20px' }}   onClick={() => {*/}
        {/*  addFavorite()*/}
        {/*}}>*/}
        {/*  一键收藏*/}
        {/*</Text>*/}
      </CenterFlex>
    </CenterFlex>
  )
}
const LoginContent = withLogin({
  initialValues: { username: '', password: '' },
  next: 'login',
  validationSchema: LoginSchema,
  onSuccess: ({ data, values }) => {
    const value = getLocalCache('c')
    const receiveLink = getLocalCache('red_receive')
    if (value?.checked) {
      setLocalCache('up', values)
    }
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
  onError: ({ props, error, values }) => {
    if (error?.code === 40045) {
      props.dispatch(
        setShowModal({ type: 'googleAuthenticator', extra: { values } })
      )
    } else if ([40060, 40061].includes(error?.code)) {
      props.dispatch(
        setShowModal({
          type: 'InitialBindingModal',
          extra: { values, hasPwd: [40061].includes(error?.code) }
        })
      )
    } else if ([40034, 40064].includes(error?.code)) {
      const [
        security_key = '',
        security_question = '',
        security_reminder = ''
      ] = error?.message?.split('-') || []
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
            isEnabledGoogle: false,
            isRiskAccount: error?.code === 40034
          }
        })
      )
    } else {
      Toast.fail(error?.message || '处理失败', 2)
    }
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
    ...props
  }) => {
    const location = useLocation()
    const { t } = useTranslation()
    const { startRegister } = useStartBehavior()
    const [active, setActive] = useState(false)
    const { bot_username } = useSelector(state => state.hash)

    useEffect(() => {
      if (values.username && values.password) {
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
      <div style={{ position: 'relative', marginTop: '20px' }}>
        <img
          src={IMAGES[`lu_${TENANT_ID}`]}
          width={'100%'}
          style={{ borderRadius: '10px' }}
          alt=""
        />
        <Form onSubmit={handleSubmit} style={{ zIndex: '99' }}>
          <StartFlex
            flexDirection="column"
            borderRadius="8px"
            padding="5px 10px 10px 10px"
            boxShadow="0 0 12px 0 #cfdff0"
            bg="#fff"
            style={{ position: 'relative', top: '-40px' }}
          >
            {/* <FormTab /> */}
            <CenterFlex height="10px" />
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
            <Word setFieldValue={setFieldValue} />
            <ColumnFlex height="auto" mt="15px" style={{ gap: '10px' }}>
              <SubmitButton disabled={isSubmitting} active={active}>
                {loading ? (
                  <>
                    <CenterFlex width="18px" height="18px">
                      <FadingCircle size={16} color={'white'} />
                    </CenterFlex>
                    <Text fontSize="14px" color="white" ml="5px">
                      {t('登录中')}...
                    </Text>
                  </>
                ) : (
                  <Text fontSize="14px" color={active ? 'white' : '#909fbb'}>
                    {t('登录')}
                  </Text>
                )}
              </SubmitButton>
              <BetweenFlex>
                <TgLogin
                  onClick={() =>
                    window._open(
                      `tg://resolve?domain=${bot_username}`,
                      '_blank'
                    )
                  }
                >
                  &nbsp;&nbsp;
                  <Img
                    src={IMAGES.tgIcon}
                    width="24px"
                    height="24px"
                    borderRadius="50%"
                  />
                  Telegram登录 &nbsp;&nbsp;
                </TgLogin>
                <Text
                  color="#4080FF"
                  fontSize="18px"
                  style={{
                    cursor: 'pointer',
                    textDecoration: 'underline',
                    textUnderlineOffset: '5px'
                  }}
                  onClick={() => {
                    startRegister()
                  }}
                >
                  注册
                </Text>
              </BetweenFlex>
            </ColumnFlex>
            <Description />
            {/*<OtherLoginContent />*/}
            {/*<HelpServer mt="10px" />*/}
          </StartFlex>
        </Form>
      </div>
    )
  }
)
export const LoginTop = () => {
  return (
    <CenterFlex flexDirection="column" style={{ gap: '20px' }}>
      <CenterFlex style={{ gap: '5px' }}>
        <Img src={CONFIG.logo} width={'auto'} height={'36px'} />
        <CenterFlex flexDirection="column" width={'auto'} ml="6px">
          <Text
            fontWeight={'bold'}
            color={'#4080ff'}
            fontSize={'24px'}
            style={{ whiteSpace: 'nowrap' }}
          >
            {CONFIG.site_name}哈希
          </Text>
          <Text color={'#575e71'} fontSize={'16px'}>
            {CONFIG.domain}
          </Text>
        </CenterFlex>
      </CenterFlex>
      <CenterFlex>
        <img src={IMAGES.text} width={'80%'} alt="" />
      </CenterFlex>
    </CenterFlex>
  )
}
const BottomContent = () => (
  <CenterFlex
    flexDirection="column"
    style={{ position: 'relative', top: '-30px' }}
  >
    <CenterFlex>
      <Text color={'#575e71'} fontSize={'12px'}>
        {CONFIG.site_name}娱乐所属和经营 注册地址：
        <Text color={'#5180f6'}>{CONFIG.domain}</Text>
      </Text>
    </CenterFlex>
    <CenterFlex>
      <Text color={'#575e71'} fontSize={'12px'}>
        {CONFIG.site_name}娱乐 © 版权所有 侵权必究
      </Text>
    </CenterFlex>
  </CenterFlex>
)
export default () => {
  // const location = useLocation()
  // useEffect(() => {
  //   console.log('Navigated to:', location.pathname);
  // }, [location]);
  return (
    <Layout>
      <LoginTop />
      <LoginContent />
      {/*<BotTutorial />*/}
      <BottomContent />
    </Layout>
  )
}
