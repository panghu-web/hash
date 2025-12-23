import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { navigate, useLocation } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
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
// import { QRCodeSVG } from 'qrcode.react'
import RetrievePasswordModal from 'components/RetrievePassword/RetrievePasswordModal'
import SecurityRetrieveAccountModal from 'components/SecurityRetrieveAccount/SecurityRetrieveAccountModal'
// import { FormTab } from './Register'
// import useTgAuth from 'hooks/useTgAuth'
import CONFIG from 'config'
import Logo from 'components/Logo'
import { TENANT_ID } from 'constants.js'
import Service from 'components/Service'
import useStartBehavior from 'hooks/useStartBehavior'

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

// const Desc = styled(CenterFlex)`
//   height: auto;
//   // margin-bottom: 20px;
//   color: #5180f6;
//   font-size: 14px;
//   cursor: pointer;
//   &::before {
//     content: '';
//     display: block;
//     width: 65px;
//     height: 1px;
//     background-color: #5180f6;
//   }
//   &::after {
//     content: '';
//     display: block;
//     width: 65px;
//     height: 1px;
//     background-color: #5180f6;
//   }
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
  const dispatch = useDispatch()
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
        style={{
          cursor: 'pointer'
        }}
        onClick={() => {
          //  navigate('/securityRetrieveAccount')
          dispatch(
            setShowModal({
              type: 'SecurityRetrieveAccountModal',
              extra: {
                maxWidth: '500px'
              }
            })
          )
        }}
      >
        {t('忘记账号')}
      </Text>
      <Text
        fontSize="14px"
        lineHeight="14px"
        color="active"
        style={{
          cursor: 'pointer'
        }}
        onClick={() => {
          // navigate('/change_password')
          dispatch(
            setShowModal({
              type: 'RetrievePasswordModal',
              extra: {
                maxWidth: '500px'
              }
            })
          )
        }}
      >
        {t('忘记密码?')}
      </Text>
    </BetweenFlex>
  )
}

// const BotTutorial = () => {
//     const [visible, setVisible] = useState(false)
//     const { is_agent, is_promote_view } = useSelector(state => state.hash)
//     return (
//         <>
//             {!(is_agent === true && is_promote_view === false) && (
//                 <CenterFlex flexDirection="column" mt="20px">
//                     <CenterFlex height="20px">
//                         <Text
//                             color="active"
//                             fontSize="12px"
//                             lineHeight="20px"
//                             onClick={() => setVisible(!visible)}
//                         >
//                             已绑定机器人，不知道账号密码？
//                         </Text>
//                         <Img src={IMAGES.sxjt} width="12px" height="auto" />
//                     </CenterFlex>
//                     {visible && <Img src={IMAGES.bot_login_tutorial} mt="10px" />}
//                 </CenterFlex>
//             )}
//         </>
//     )
// }

// const OtherLoginContent = () => {
//     const { t } = useTranslation()
//     // const { authTg } = useTgAuth()
//     const { bot_username } = useSelector(state => state.hash)
//     return (
//         <CenterFlex flexDirection="column" mt="20px">
//             <Desc>&nbsp;&nbsp;{t('使用以下方式登录')}&nbsp;&nbsp;</Desc>
//             <CenterFlex
//                 flexDirection="column"
//                 onClick={() =>
//                     window._open(`tg://resolve?domain=${bot_username}`, '_blank')
//                 }
//             >
//                 <Img
//                     src={IMAGES.tgIcon}
//                     width="40px"
//                     height="40px"
//                     borderRadius="50%"
//                 />
//                 <Text color="#575e71" fontSize="14px" mt="8px">
//                     Telegram
//                 </Text>
//             </CenterFlex>
//         </CenterFlex>
//     )
// }

const TgLogin = styled.div`
  display: flex;
  border-radius: 8px;
  justify-content: center;
  align-items: center;
  width: auto;
  height: 40px;
  cursor: pointer;
`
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
    const { startRegister } = useStartBehavior()
    const location = useLocation()
    const { t } = useTranslation()
    const [active, setActive] = useState(false)
    // const { authTg } = useTgAuth()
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
      <Form
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '5px'
        }}
        onSubmit={handleSubmit}
      >
        {/* <FormTab /> */}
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
          <Word setFieldValue={setFieldValue} />

          <ColumnFlex
            marginTop="20px"
            style={{
              gap: '10px'
            }}
          >
            <SubmitButton
              disabled={isSubmitting}
              active={active}
              style={{ height: '40px' }}
            >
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
                  window._open(`tg://resolve?domain=${bot_username}`, '_blank')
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
          {/* <QrcodeBlock /> */}
          {/*<OtherLoginContent />*/}
          {/*<HelpServer mt="10px" />*/}
        </StartFlex>
      </Form>
    )
  }
)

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
  padding: 30px 30px 10px 30px;
`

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
  return (
    <Layout>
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
          <LoginContent />

          {/*<LoginContent />*/}
          {/*<BotTutorial />*/}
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
        </LoginBlock>
      </CenterFlex>

      <RetrievePasswordModal />
      <SecurityRetrieveAccountModal />
    </Layout>
  )
}
