import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import { Header, FormField } from './Login'
import CenterFlex, { BetweenFlex, StartFlex } from '../components/Flex'
import { CommonSpan } from '../components/Text'
import QRCode from 'qrcode.react'
import { copyTextToClipboard } from 'utils'
import { Toast } from 'antd-mobile'
import Button from '../components/Button'
import { withFormik, Form } from 'formik'
import { connect, useDispatch, useSelector } from 'react-redux'
import {
  transferResetSchema,
  transferResetUsernameSchema,
  emailConfirmedResetSchema,
  EmailAndCodeSchema,
  EmailConfirmSchema,
  EmailCodeResetSchema,
  resetPwsPureSchema
} from 'schema/user'
import {
  featchTransferVucher,
  resetPws,
  resetPwsUsername,
  resetPwsEmailConfirmed,
  bindEmail,
  sendEmailCode,
  noLoginSendEmailCode,
  resetPwsEmailCode,
  resetPwsPure
} from 'slices/user'
import withCounter from 'hoc/withCounter'
import Icon from '../components/IconFont'
import { useTranslation } from 'react-i18next'

// const IMAGES = {
//   saomaLogo: require('../assets/img/home/saoma_logo.png')
// }

const withForm = ({
  initialValues,
  validationSchema,
  next = 'resetPws',
  onReady,
  onSuccess,
  onError
}) => WrappedForm => {
  const FormComponent = withFormik({
    mapPropsToValues: () => initialValues,
    validateOnChange: false,
    validationSchema,
    handleSubmit: (values, { setFieldError, setSubmitting, props }) => {
      onReady && onReady({ props, values })
      const params = { ...values }
      if (params.new_password !== params.new_password1) {
        setFieldError('new_password1', '两次密码不一致')
        return
      }
      delete params.new_password1
      props[next](params)
        .then(data => {
          props.onSuccess && props.onSuccess(props)
          onSuccess && onSuccess({ props, data })
        })
        .catch(error => {
          onError && onError({ error, props })
        })
        .finally(() => setSubmitting(false))
    }
  })(WrappedForm)
  return connect(
    ({ user }) => ({ ...user }),
    dispatch => ({
      dispatch: dispatch,
      resetPws: values => dispatch(resetPws(values)), //转账验证修改密码
      resetPwsUsername: values => dispatch(resetPwsUsername(values)), //转账验证重置密码
      resetPwsEmailConfirmed: values =>
        dispatch(resetPwsEmailConfirmed(values)), //已绑定邮箱用户重置密码
      bindEmail: values => dispatch(bindEmail(values)), //绑定邮箱
      sendEmailCode: values => dispatch(sendEmailCode(values)), //发送绑定邮箱验证码
      noLoginSendEmailCode: values => dispatch(noLoginSendEmailCode(values)), //不登录发送邮箱验证码
      resetPwsEmailCode: values => dispatch(resetPwsEmailCode(values)), //邮箱验证码找回密码
      resetPwsPure: values => dispatch(resetPwsPure(values)) //旧密码修改密码
    })
  )(FormComponent)
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: #4080ff;
`
const Choose = ({ handleClick }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      flexDirection="column"
      bg="#fff"
      height="188px"
      borderRadius="8px"
      padding="10px"
      mt="20px"
    >
      <CenterFlex height="40px" width="125px" bg="active" borderRadius="20px">
        <CommonSpan
          color="white"
          height="40px"
          lineHeight="40px"
          width="100%"
          textAlign="center"
          fontSize="14px"
          fontWeight="bold"
          onClick={() => {
            handleClick && handleClick('notyet')
          }}
        >
          {t('未绑定邮箱')}
        </CommonSpan>
      </CenterFlex>
      <CenterFlex
        height="40px"
        mt="20px"
        width="125px"
        bg="active"
        borderRadius="20px"
      >
        <CommonSpan
          color="white"
          height="40px"
          lineHeight="40px"
          width="100%"
          textAlign="center"
          fontSize="14px"
          fontWeight="bold"
          onClick={() => {
            handleClick && handleClick('already')
          }}
        >
          {t('已绑定邮箱')}
        </CommonSpan>
      </CenterFlex>
    </CenterFlex>
  )
}
const Tab = ({ tab, setTab }) => {
  const { t } = useTranslation()
  return (
    <BetweenFlex borderRadius="8px 8px 0 0" bg="#d2e1ff" height="40px">
      <CommonSpan
        color={tab === 'notyet' ? 'active' : '#333'}
        bg={tab === 'notyet' ? 'white' : 'transparent'}
        onClick={() => setTab('notyet')}
        width="50%"
        height="40px"
        lineHeight="40px"
        textAlign="center"
        style={{ borderRadius: '8px 8px 0 0' }}
      >
        {t('转账找回')}
      </CommonSpan>
      <CommonSpan
        color={tab === 'already' ? 'active' : '#333'}
        bg={tab === 'already' ? 'white' : 'transparent'}
        onClick={() => setTab('already')}
        width="50%"
        height="40px"
        lineHeight="40px"
        textAlign="center"
        style={{ borderRadius: '8px 8px 0 0' }}
      >
        {t('邮箱找回')}
      </CommonSpan>
    </BetweenFlex>
  )
}
//验证发送邮箱验证码
const AlreadyVerify = ({ setStep, handleClick }) => {
  const { t } = useTranslation()
  const Component = withForm({
    initialValues: {
      email: '',
      event: 'reset_password'
    },
    validationSchema: EmailConfirmSchema,
    next: 'noLoginSendEmailCode',
    onReady: ({ values }) => {
      handleClick && handleClick(values.email)
    },
    onSuccess: () => {
      setStep('reset')
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(({ handleSubmit, ...props }) => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <CenterFlex
          flexDirection="column"
          bg="#fff"
          borderRadius="8px"
          padding="10px"
        >
          <FormField
            label={t('邮箱')}
            placeholder={t('请输入邮箱')}
            name="email"
            type="text"
          />
          <CenterFlex bg="active" height="40px" borderRadius="20px" mt="20px">
            <Button
              color="white"
              width="100%"
              height="100%"
              fontSize="14px"
              fontWeight="bold"
              type="submit"
            >
              {t('下一步')}
            </Button>
          </CenterFlex>
        </CenterFlex>
      </Form>
    )
  })
  return <Component />
}
//邮箱验证码重置密码
const AlreadyReset = ({ email, setStep }) => {
  const { t } = useTranslation()
  const Component = withForm({
    initialValues: {
      code: '',
      new_password: '',
      email
    },
    validationSchema: EmailCodeResetSchema,
    next: 'resetPwsEmailCode',
    onSuccess: () => {
      setStep('success')
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(({ handleSubmit, values, ...props }) => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <CenterFlex
          flexDirection="column"
          bg="#fff"
          borderRadius="8px"
          padding="10px"
          style={{ position: 'relative' }}
        >
          <StartFlex fontSize="24px" fontWeight="bold" color="#333">
            {t('重置密码')}
          </StartFlex>
          <StartFlex mt="10px">
            <CommonSpan fontSize="12px" color="#7f7f7f" lineHeight="20px">
              {t('验证码已发送至邮箱：')}
              <CommonSpan fontSize="12px" color="active" lineHeight="20px">
                {email}
              </CommonSpan>
              {t('，请注意查收，15分钟内有效。')}
            </CommonSpan>
          </StartFlex>
          <FormField
            label={t('验证码')}
            placeholder={t('请输入验证码')}
            name="code"
            type="text"
          />
          <FormField
            label={t('新密码')}
            placeholder={t('请输入密码')}
            name="new_password"
            type="password"
          />
          <FormField
            label={t('确认密码')}
            placeholder={t('请再次输入新密码')}
            name="new_password1"
            type="password"
          />
          <CenterFlex bg="active" height="40px" borderRadius="20px" mt="20px">
            <Button
              color="white"
              width="100%"
              height="100%"
              fontSize="14px"
              fontWeight="bold"
              type="submit"
            >
              {t('下一步')}
            </Button>
          </CenterFlex>
        </CenterFlex>
      </Form>
    )
  })
  return <Component />
}
export const Success = ({ handleClick, text = '密码已重置，请重新登录！' }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      flexDirection="column"
      bg="#fff"
      borderRadius="8px"
      padding="10px"
    >
      <Icon
        className="icon-xuanze"
        color="active"
        style={{ fontSize: '60px' }}
        mt="10px"
      />
      <CommonSpan color="#333" fontSize="14px" mt="10px">
        {t(text)}
      </CommonSpan>
      <CenterFlex
        width="125px"
        height="40px"
        borderRadius="20px"
        bg="active"
        color="white"
        fontSize="14px"
        mt="20px"
        mb="10px"
        onClick={() => {
          handleClick && handleClick()
        }}
      >
        {t('确认')}
      </CenterFlex>
    </CenterFlex>
  )
}
const AlreadyMaps = {
  verify: AlreadyVerify,
  reset: AlreadyReset,
  success: Success
}
const Already = ({ tab, setTab }) => {
  const [step, setStep] = useState('verify')
  const [email, setEmail] = useState('')
  const Component = AlreadyMaps[step]
  return (
    <CenterFlex flexDirection="column" bg="#fff" borderRadius="8px" mt="20px">
      <Tab tab={tab} setTab={setTab} />
      <Component
        setStep={setStep}
        email={email}
        handleClick={r => {
          if (step === 'success') {
            startLogin()
          } else {
            setEmail(r)
          }
        }}
      />
    </CenterFlex>
  )
}
//转账验证

export const NotyetVerify = ({ setStep, handleClick }) => {
  const { t } = useTranslation()
  const [data, setData] = useState({
    address: '',
    amount: '',
    v_code: ''
  })
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(featchTransferVucher())
      .then(res => {
        setData(res)
      })
      .catch(console.warn)
  }, [dispatch])
  return (
    <CenterFlex
      flexDirection="column"
      bg="#fff"
      borderRadius="8px"
      padding="10px"
    >
      <CommonSpan color="#333" fontSize="18px" fontWeight="bold">
        {t('转账验证')}
      </CommonSpan>
      <CommonSpan color="#333" fontSize="12px" mt="20px">
        {t('请向以下地址转账')}
      </CommonSpan>
      <CenterFlex mt="10px" style={{ alignItems: 'flex-end' }}>
        <CommonSpan color="active" fontSize="18px" fontWeight="bold">
          {data.amount}
        </CommonSpan>
        <CommonSpan color="#EC808D" fontSize="20px" fontWeight="bold" ml="5px">
          TRX
        </CommonSpan>
      </CenterFlex>
      <CenterFlex mt="10px">
        <div
          style={{
            background: '#fff',
            border: '1px solid #f1f1f1',
            padding: '6px'
          }}
        >
          <QRCode
            value={data.address}
            size={130}
            // imageSettings={{
            //   src: IMAGES.saomaLogo,
            //   width: 21,
            //   height: 21,
            //   excavate: true
            // }}
          />
        </div>
      </CenterFlex>
      <CommonSpan color="#7f7f7f" fontSize="12px" mt="10px">
        {data.address}
      </CommonSpan>
      <CommonSpan
        color="active"
        fontSize="12px"
        mt="10px"
        onClick={() => {
          copyTextToClipboard(data.address)
          Toast.success(t('复制成功，只支持TRX，请不要转账USDT'), 5)
        }}
      >
        {t('复制地址')}
      </CommonSpan>
      <CenterFlex
        bg="active"
        height="40px"
        borderRadius="20px"
        mt="20px"
        mb="20px"
        width="214px"
      >
        <Button
          color="white"
          width="100%"
          height="100%"
          fontSize="14px"
          fontWeight="bold"
          type="button"
          onClick={() => {
            setStep && setStep('reset')
            handleClick && handleClick(data)
          }}
        >
          {t('我已转账')}
        </Button>
      </CenterFlex>
    </CenterFlex>
  )
}
//转账验证账号找回重置密码
const NotyetReset = ({ v_code, setStep }) => {
  const { t } = useTranslation()
  const Component = withForm({
    initialValues: {
      v_code,
      username: '',
      new_password: ''
    },
    validationSchema: transferResetUsernameSchema,
    next: 'resetPwsUsername',
    onSuccess: () => {
      setStep('success')
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(({ setStep, handleSubmit, values, ...props }) => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <CenterFlex
          flexDirection="column"
          bg="#fff"
          borderRadius="8px"
          padding="10px"
        >
          <FormField
            label={t('账号')}
            placeholder={t('请输入账号')}
            name="username"
            type="text"
          />
          <FormField
            label={t('新密码')}
            placeholder={t('请输入密码')}
            name="new_password"
            type="password"
          />
          <FormField
            label={t('确认密码')}
            placeholder={t('请再次输入新密码')}
            name="new_password1"
            type="password"
          />
          <CenterFlex bg="active" height="40px" borderRadius="20px" mt="20px">
            <Button
              color="white"
              width="100%"
              height="100%"
              fontSize="14px"
              fontWeight="bold"
              type="submit"
            >
              {t('下一步')}
            </Button>
          </CenterFlex>
        </CenterFlex>
      </Form>
    )
  })
  return <Component />
}
//转账验证修改密码
export const TransferReset = ({ v_code, onSuccess }) => {
  const { t } = useTranslation()
  const Component = withForm({
    initialValues: {
      v_code,
      old_password: '',
      new_password: ''
    },
    validationSchema: transferResetSchema,
    next: 'resetPws',
    onSuccess: () => {
      onSuccess && onSuccess()
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(({ setStep, handleSubmit, values, ...props }) => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <CenterFlex
          flexDirection="column"
          bg="#fff"
          borderRadius="8px"
          padding="10px"
          style={{ position: 'relative' }}
        >
          <CommonSpan
            fontSize="12px"
            color="active"
            style={{
              position: 'absolute',
              right: '10px',
              top: '20px',
              zIndex: 10
            }}
            onClick={() => navigate('/change_password')}
          >
            {t('忘记密码？')}
          </CommonSpan>
          <FormField
            label={t('原始密码')}
            placeholder={t('请输入账号')}
            name="old_password"
            type="password"
          />
          <FormField
            label={t('新密码')}
            placeholder={t('请输入密码')}
            name="new_password"
            type="password"
          />
          <FormField
            label={t('确认密码')}
            placeholder={t('请再次输入新密码')}
            name="new_password1"
            type="password"
          />
          <CenterFlex bg="active" height="40px" borderRadius="20px" mt="20px">
            <Button
              color="white"
              width="100%"
              height="100%"
              fontSize="14px"
              fontWeight="bold"
              type="submit"
            >
              {t('确认')}
            </Button>
          </CenterFlex>
        </CenterFlex>
      </Form>
    )
  })
  return <Component />
}
//旧密码or临时密码 重置密码
export const ResetPwsPure = ({ onSuccess }) => {
  const { is_temp_pwd_user } = useSelector(state => state.user)
  const password = JSON.parse(window.sessionStorage.getItem('ap'))?.password
  const { t } = useTranslation()
  const Component = withForm({
    initialValues: {
      old_password: is_temp_pwd_user && password ? password : '',
      new_password: ''
    },
    validationSchema: resetPwsPureSchema,
    next: 'resetPwsPure',
    onSuccess: () => {
      onSuccess && onSuccess()
      window.sessionStorage.removeItem('ap')
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(({ setStep, handleSubmit, values, ...props }) => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <CenterFlex
          flexDirection="column"
          bg="#fff"
          borderRadius="8px"
          padding="10px"
          style={{ position: 'relative' }}
        >
          {/* <CommonSpan
            fontSize="12px"
            color="active"
            style={{
              position: 'absolute',
              right: '10px',
              top: '20px',
              zIndex: 10
            }}
            onClick={() => navigate('/change_password')}
          >
            {t('忘记密码？')}
          </CommonSpan> */}
          {!is_temp_pwd_user && (
            <FormField
              label={t('原始密码')}
              placeholder={t('请输入原始密码')}
              name="old_password"
              type="password"
            />
          )}
          <FormField
            label={t('新密码')}
            placeholder={t('请输入密码')}
            name="new_password"
            type="password"
          />
          <FormField
            label={t('确认密码')}
            placeholder={t('请再次输入新密码')}
            name="new_password1"
            type="password"
          />
          <CenterFlex bg="active" height="40px" borderRadius="20px" mt="20px">
            <Button
              color="white"
              width="100%"
              height="100%"
              fontSize="14px"
              fontWeight="bold"
              type="submit"
            >
              {t('确认')}
            </Button>
          </CenterFlex>
        </CenterFlex>
      </Form>
    )
  })
  return <Component />
}
//已绑定邮箱状态修改密码
export const EmailConfirmedReset = ({ onSuccess }) => {
  const { t } = useTranslation()
  const Component = withForm({
    initialValues: {
      old_password: '',
      new_password: ''
    },
    validationSchema: emailConfirmedResetSchema,
    next: 'resetPwsEmailConfirmed',
    onSuccess: () => {
      onSuccess && onSuccess()
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(({ setStep, handleSubmit, values, ...props }) => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <CenterFlex
          flexDirection="column"
          bg="#fff"
          borderRadius="8px"
          padding="10px"
          style={{ position: 'relative' }}
        >
          <CommonSpan
            fontSize="12px"
            color="active"
            style={{
              position: 'absolute',
              right: '10px',
              top: '20px',
              zIndex: 10
            }}
            onClick={() => navigate('/change_password')}
          >
            {t('忘记密码？')}
          </CommonSpan>
          <FormField
            label={t('原始密码')}
            placeholder={t('请输入账号')}
            name="old_password"
            type="password"
          />
          <FormField
            label={t('新密码')}
            placeholder={t('请输入密码')}
            name="new_password"
            type="password"
          />
          <FormField
            label={t('确认密码')}
            placeholder={t('请再次输入新密码')}
            name="new_password1"
            type="password"
          />
          <CenterFlex bg="active" height="40px" borderRadius="20px" mt="20px">
            <Button
              color="white"
              width="100%"
              height="100%"
              fontSize="14px"
              fontWeight="bold"
              type="submit"
            >
              {t('确定')}
            </Button>
          </CenterFlex>
        </CenterFlex>
      </Form>
    )
  })
  return <Component />
}

//已绑定邮箱状态修改密码
const SendButton = styled(CommonSpan)`
  position: absolute;
  right: 20px;
  top: 55px;
  z-index: 10;
`
const CounterButton = withCounter(SendButton, {})
const Be = ({
  setFieldError,
  setFieldTouched,
  handleSubmit,
  values,
  sendEmailCode,
  setStep,
  errors,
  ...props
}) => {
  const { t } = useTranslation()
  const [counter, setCounter] = useState(false)
  const handleSendCode = () => {
    if (errors.email) {
      setFieldError('email', errors.email)
      return
    }
    sendEmailCode({ email: values.email, event: 'bind_email' })
      .then(res => {
        setCounter(true)
        setFieldError(
          'email',
          `${t('验证码已发送至')}${values.email}${t('，15分钟内有效')}`
        )
      })
      .catch(error => {
        error && Toast.fail(error.message, 1)
      })
  }
  useEffect(() => {
    setFieldTouched('email', false)
  }, [setFieldTouched])
  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        borderRadius="8px"
        padding="10px"
        style={{ position: 'relative' }}
      >
        {counter ? (
          <CounterButton
            fontSize="12px"
            color="#AAA"
            format={num => `${num}${t('秒后重新发送')}`}
            handleDone={() => {
              setCounter(false)
            }}
          />
        ) : (
          <SendButton
            fontSize="12px"
            color="active"
            onClick={() => {
              setFieldTouched('email', true)
              handleSendCode()
            }}
          >
            {t('发送验证码')}
          </SendButton>
        )}

        <FormField
          label={t('邮箱地址')}
          placeholder={t('请输入邮箱地址')}
          name="email"
          type="text"
        />
        <FormField
          label={t('验证码')}
          placeholder={t('请输入验证码')}
          name="code"
          type="text"
        />
        <CenterFlex bg="active" height="40px" borderRadius="20px" mt="20px">
          <Button
            color="white"
            width="100%"
            height="100%"
            fontSize="14px"
            fontWeight="bold"
            type="submit"
          >
            {t('确定')}
          </Button>
        </CenterFlex>
      </CenterFlex>
    </Form>
  )
}
export const BindEmail = ({ onSuccess, ...props }) => {
  const Component = withForm({
    initialValues: {
      code: '',
      email: ''
    },
    validationSchema: EmailAndCodeSchema,
    next: 'bindEmail',
    onSuccess: () => {
      onSuccess && onSuccess()
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(Be)
  return <Component {...props} />
}
const NotyetMaps = {
  verify: NotyetVerify,
  reset: NotyetReset,
  success: Success
}
const Notyet = ({ tab, setTab }) => {
  const [step, setStep] = useState('verify')
  const [vcode, setVcode] = useState('')
  const Component = NotyetMaps[step]
  return (
    <CenterFlex flexDirection="column" bg="#fff" borderRadius="8px" mt="20px">
      <Tab tab={tab} setTab={setTab} />
      <Component
        setStep={setStep}
        v_code={vcode}
        handleClick={data => {
          if (step === 'success') {
            startLogin()
          } else {
            setVcode(data.v_code)
          }
        }}
      />
    </CenterFlex>
  )
}

export default () => {
  const [tab, setTab] = useState('')
  const { t } = useTranslation()
  return (
    <Layout>
      <Header title={t('找回密码')} />
      {tab === '' && <Choose handleClick={r => setTab(r)} />}
      {tab === 'already' && <Already tab={tab} setTab={setTab} />}
      {tab === 'notyet' && <Notyet tab={tab} setTab={setTab} />}
    </Layout>
  )
}
