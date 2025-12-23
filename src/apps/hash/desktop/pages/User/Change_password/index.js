import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { Form } from 'formik'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { QRCodeSVG } from 'qrcode.react'
import { copyTextToClipboard } from 'utils'
import { TitleTop } from 'components/Header'
import FormField from 'components/FormField'
import FormTab from 'components/FormTab'
import HelpServer from 'components/HelpServer'
import MessageModel from 'components/MessageModel'
import { TimeRemind } from 'components/Custom'
import useCheckBinding from 'hooks/useCheckBinding'
import { withForm, Success } from 'components/ChangePassword'
import {
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Text,
  Button,
  Img
} from 'components/El'
import {
  transferResetUsernameSchema,
  UsernameConfirmSchema,
  EmailConfirmSchema,
  EmailCodeResetSchema,
  SecurityResetPwdStep2Schema
} from 'schema/user'
import { featchTransferVucher, checkTransferAdress } from 'slices/user'
import { setShowModal } from 'slices/ui'
import SelectedModal from '../ChangeOldPassword/components/SelectedModal'
import { SecurityField } from 'components/Security'
import useStartBehavior from 'hooks/useStartBehavior'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
`
const Choose = ({ handleClick }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      flexDirection="column"
      height="auto"
      width="400px"
      margin="0 auto"
    >
      <CenterFlex height="40px" mt="20px" bg="#e1f1ff" borderRadius="8px">
        <Text
          color="active"
          height="40px"
          lineHeight="40px"
          width="100%"
          textAlign="center"
          fontSize="14px"
          onClick={() => {
            handleClick && handleClick('security')
          }}
        >
          {t('密保找回')}
        </Text>
      </CenterFlex>
      {/* <CenterFlex height="40px" mt="20px" bg="#e1f1ff" borderRadius="8px">
        <Text
          color="active"
          height="40px"
          lineHeight="40px"
          width="100%"
          textAlign="center"
          fontSize="14px"
          onClick={() => {
            handleClick && handleClick('recharge')
          }}
        >
          {t('首充地址找回')}
        </Text>
      </CenterFlex> */}
      {/* <CenterFlex height="40px" mt="20px" bg="#e1f1ff" borderRadius="8px">
        <Text
          color="active"
          height="40px"
          lineHeight="40px"
          width="100%"
          textAlign="center"
          fontSize="14px"
          onClick={() => {
            handleClick && handleClick('already')
          }}
        >
          {t('邮箱地址找回')}
        </Text>
      </CenterFlex> */}
      <HelpServer mt="10px" />
    </CenterFlex>
  )
}
const Tab = ({ tab, setTab, setStep, setUsername }) => {
  const { t } = useTranslation()
  return (
    <BetweenFlex height="40px" width="90%">
      <FormTab
        label={t('转账找回')}
        active={tab === 'transfer'}
        handleClick={() => {
          setTab('transfer')
          setUsername('')
          setStep('nameverify')
        }}
      />
      {/* <FormTab
        label={t('首充找回')}
        active={tab === 'recharge'}
        handleClick={() => {
          setTab('recharge')
          setUsername('')
          setStep('nameverify')
        }}
      /> */}
      {/* <FormTab
        label={t('邮箱找回')}
        active={tab === 'already'}
        handleClick={() => {
          setTab('already')
          setUsername('')
        }}
      /> */}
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
  })(({ handleSubmit, errors, touched, ...props }) => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <CenterFlex
          flexDirection="column"
          bg="#fff"
          borderRadius="8px"
          padding="10px"
        >
          <FormField
            label={t('用户名')}
            placeholder={t('请输入用户名')}
            name="username"
            type="text"
            errors={errors}
            touched={touched}
            icon="username"
          />
          <FormField
            label={t('邮箱')}
            placeholder={t('请输入邮箱')}
            name="email"
            type="text"
            errors={errors}
            touched={touched}
            icon="email"
          />
          <CenterFlex
            bg="active"
            height="40px"
            borderRadius="8px"
            width="110px"
          >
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
          <HelpServer mt="10px" />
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
      new_password2: '',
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
  })(({ handleSubmit, values, errors, touched, ...props }) => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <CenterFlex
          flexDirection="column"
          bg="#fff"
          borderRadius="8px"
          padding="10px"
          style={{ position: 'relative' }}
        >
          <StartFlex mt="10px" mb="10px">
            <Text fontSize="12px" color="#7f7f7f" lineHeight="20px">
              {t('验证码已发送至邮箱：')}
              <Text fontSize="12px" color="active" lineHeight="20px">
                {email}
              </Text>
              ，{t('请注意查收，15分钟内有效')}。
            </Text>
          </StartFlex>
          <FormField
            label={t('验证码')}
            placeholder={t('请输入验证码')}
            name="code"
            type="text"
            errors={errors}
            touched={touched}
            icon="username"
          />
          <FormField
            label={t('新密码')}
            placeholder={t('请输入新密码')}
            name="new_password"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />
          <FormField
            label={t('确认密码')}
            placeholder={t('请再次输入新密码')}
            name="new_password2"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />
          <CenterFlex
            bg="active"
            height="40px"
            borderRadius="8px"
            width="110px"
          >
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
          <HelpServer mt="10px" />
        </CenterFlex>
      </Form>
    )
  })
  return <Component />
}
const AlreadyMaps = {
  verify: AlreadyVerify,
  reset: AlreadyReset,
  success: Success
}
const Already = ({ tab, setTab }) => {
  const [step, setStep] = useState('verify')
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const Component = AlreadyMaps[step]
  const { startLogin } = useStartBehavior()
  return (
    <CenterFlex
      flexDirection="column"
      borderRadius="8px"
      padding="10px"
      bg="#fff"
      mt="10px"
    >
      <Tab
        tab={tab}
        setTab={setTab}
        setStep={setStep}
        setUsername={setUsername}
      />
      <Component
        email={email}
        username={username}
        setStep={setStep}
        setUsername={setUsername}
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
// 验证用户名
const UsernameVerify = ({
  tab,
  username,
  setStep,
  setVisible,
  setUsername,
  handleClick
}) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const user = useSelector(state => state.user)
  const address = user?.address || ''
  const isLogin = Boolean(user?.id)
  const { handleOpenBindingAddress } = useCheckBinding()
  const Component = withForm({
    initialValues: {
      username,
      p_type: tab
    },
    validationSchema: UsernameConfirmSchema,
    next: 'resetPwsTransfer',
    onReady: ({ values }) => {
      setUsername && setUsername(values.username)
      handleClick && handleClick(values.username)
    },
    onSuccess: ({ values }) => {
      // setVisible(true)
      // setStep('verify')
      const _extra = {
        entrance: 'change_password',
        username: values?.username,
        isLogin: isLogin
      }
      if (!isLogin) {
        _extra.hideTitleTag = true
        _extra.noSecurityPassword = true
        _extra.title = '验证地址'
        _extra.activeTab = '验证地址'
        _extra.hideTab = true
        _extra.isCallback = true
      } else {
        _extra.values = { address }
      }
      handleOpenBindingAddress({ ..._extra }, data => {
        setStep && setStep('reset')
      })
    },
    onError: ({ error, values }) => {
      if (isLogin && [40057, 40059].includes(error?.code)) {
        const _extra = {
          entrance: 'change_password',
          isLogin: isLogin,
          // hideTitleTag: true,
          // noSecurityPassword: true,
          // title: '验证地址',
          // activeTab: '验证地址',
          // hideTab: true,
          isCallback: true,
          username: values?.username
        }
        handleOpenBindingAddress({ ..._extra }, data => {
          setStep && setStep('reset')
        })
      } else if (!isLogin && [40057].includes(error?.code)) {
        try {
          const messageAddress = error?.message?.split(':')[1]
          if (messageAddress) {
            dispatch(
              setShowModal({
                type: 'PreBindingAddress',
                extra: {
                  entrance: 'change_password',
                  isLogin: isLogin,
                  isCallback: true,
                  hideTitleTag: true,
                  noSecurityPassword: true,
                  isVerifyAddress: true,
                  title: '验证地址',
                  activeTab: '验证地址',
                  hideTab: true,
                  username: values?.username,
                  values: { address: messageAddress.trim() },
                  onOk: () => {
                    setStep && setStep('reset')
                  }
                }
              })
            )
          } else {
            error && Toast.fail(error.message, 2)
          }
        } catch (error) {
          error && Toast.fail(error.message, 2)
        }
      } else {
        error && Toast.fail(error.message, 2)
      }
    }
  })(({ handleSubmit, errors, touched, ...props }) => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <CenterFlex
          flexDirection="column"
          bg="#fff"
          borderRadius="8px"
          padding="10px"
        >
          <FormField
            label={t('用户名')}
            placeholder={t('请输入用户名')}
            name="username"
            type="text"
            errors={errors}
            touched={touched}
            icon="username"
          />
          <CenterFlex
            bg="active"
            height="40px"
            borderRadius="8px"
            width="110px"
          >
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
          <HelpServer mt="10px" />
        </CenterFlex>
      </Form>
    )
  })
  return <Component username={username} />
}
//转账验证
export const TransferVerify = ({
  amountType,
  tab,
  username,
  data,
  setStep,
  setData
}) => {
  const { t } = useTranslation()

  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(
      featchTransferVucher({
        username: username,
        p_type: tab,
        amount_type: amountType
      })
    )
      .then(res => {
        setData(res)
      })
      .catch(console.warn)
  }, [amountType, dispatch, setData, tab, username])
  return (
    <CenterFlex flexDirection="column" mt="10px">
      <Text color="#ff3636" fontSize="12px" mt="15px">
        {t(
          tab === 'recharge'
            ? '请使用您首次充值的TRC20地址'
            : '请使用您绑定的地址'
        )}
      </Text>
      <Text color="#ff3636" fontSize="12px" mt="15px">
        <Text color="active" fontSize="12px">
          {data.user_address}
        </Text>
        {t('向以下地址转账')}
      </Text>
      <CenterFlex mt="10px" height="auto">
        <Text color="active" fontSize="20px">
          {data.amount}
        </Text>
        <Text color="#575e71" fontSize="20px" ml="5px">
          TRX
        </Text>
        <Img
          src={require('assets/icons/copy.png')}
          width="12px"
          height="auto"
          style={{ marginLeft: 8 }}
          onClick={() => {
            copyTextToClipboard(data.amount)
            Toast.success(t('复制成功'), 5)
          }}
        />
      </CenterFlex>
      <CenterFlex mt="10px" height="160px">
        {data?.address && <QRCodeSVG value={data?.address} size={160} />}
      </CenterFlex>
      <BetweenFlex
        bg="#f6f9fe"
        borderRadius="8px"
        height="38px"
        padding="0 10px"
        mt="15px"
      >
        <Text color="#6476a0" fontSize="12px">
          {data.address}
        </Text>
        <Img
          src={require('assets/icons/copy.png')}
          width="12px"
          height="auto"
          onClick={() => {
            copyTextToClipboard(data.address)
            Toast.success(t('复制成功，只支持TRX，请不要转账USDT'), 5)
          }}
        />
      </BetweenFlex>

      <CenterFlex
        bg="active"
        height="40px"
        borderRadius="8px"
        mt="15px"
        width="109px"
      >
        <Button
          color="white"
          width="100%"
          height="100%"
          fontSize="14px"
          fontWeight="bold"
          type="button"
          onClick={() => {
            // handleClick && handleClick({...data, tab, username})
            dispatch(
              checkTransferAdress({
                p_type: tab,
                username,
                amount_type: amountType
              })
            )
              .then(res => {
                setStep && setStep('reset')
              })
              .catch(err => {
                Toast.fail(err.message, 2)
              })
          }}
        >
          {t('我已转账')}
        </Button>
      </CenterFlex>
      <HelpServer mt="10px" />
    </CenterFlex>
  )
}

//转账验证账号找回重置密码
export const TransferReset = ({ v_code, username, setStep, setVisible }) => {
  const { t } = useTranslation()
  const Component = withForm({
    initialValues: {
      v_code,
      username: username,
      new_password: '',
      new_password2: ''
    },
    validationSchema: transferResetUsernameSchema,
    next: 'resetPwsUsername',
    onSuccess: () => {
      setStep('success')
    },
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(({ setStep, handleSubmit, values, errors, touched, ...props }) => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <CenterFlex
          flexDirection="column"
          borderRadius="8px"
          padding="10px"
          mt="10px"
        >
          {/* <FormField
            label={t('账号')}
            placeholder={t('请输入账号')}
            name="username"
            type="text"
            errors={errors}
            touched={touched}
            icon="username"
          /> */}
          <FormField
            label={t('新密码')}
            placeholder={t('请输入密码')}
            name="new_password"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />
          <FormField
            label={t('确认密码')}
            placeholder={t('请再次输入新密码')}
            name="new_password2"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />
          <CenterFlex
            bg="active"
            height="40px"
            borderRadius="8px"
            width="110px"
          >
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
          <HelpServer mt="10px" />
        </CenterFlex>
      </Form>
    )
  })
  return <Component />
}

const TransferMaps = {
  nameverify: UsernameVerify,
  verify: TransferVerify,
  reset: TransferReset,
  success: Success
}
const Transfer = ({
  step,
  amountType,
  tab,
  data,
  setTab,
  setStep,
  setData,
  setVisible
}) => {
  const [vcode, setVcode] = useState('')
  const [username, setUsername] = useState('')
  const Component = TransferMaps[step]
  const { startLogin } = useStartBehavior()
  return (
    <CenterFlex
      flexDirection="column"
      height="auto"
      width="400px"
      margin="0 auto"
    >
      <Tab
        tab={tab}
        setTab={setTab}
        setStep={setStep}
        setUsername={setUsername}
      />
      <Component
        tab={tab}
        username={username}
        v_code={vcode}
        amountType={amountType}
        data={data}
        setStep={setStep}
        setData={setData}
        setUsername={setUsername}
        setVisible={setVisible}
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

// 验证用户名
const SecurityNameVerify = ({
  setTab,
  initialValues,
  setInitialValues,
  handleClick
}) => {
  const { t } = useTranslation()
  const Component = withForm({
    initialValues: {
      username: ''
    },
    validationSchema: UsernameConfirmSchema,
    next: 'securityResetPwdStep1',
    onReady: ({ values }) => {},
    onSuccess: ({ values, data }) => {
      setInitialValues({ ...values, ...data.data })
      setTab('SecurityResetPwd')
    },
    onError: ({ error, values }) => {
      error && Toast.fail(error.message, 2)
    }
  })(({ handleSubmit, errors, touched, ...props }) => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <CenterFlex
          flexDirection="column"
          height="auto"
          width="400px"
          margin="0 auto"
        >
          <FormField
            label={t('用户名')}
            placeholder={t('请输入用户名')}
            name="username"
            type="text"
            errors={errors}
            touched={touched}
            icon="username"
          />
          <CenterFlex
            bg="active"
            height="40px"
            borderRadius="8px"
            width="110px"
          >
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
          <HelpServer mt="10px" />
        </CenterFlex>
      </Form>
    )
  })
  return <Component />
}

// 密保重置密码
const SecurityResetPwd = ({
  setTab,
  initialValues,
  setInitialValues,
  handleClick
}) => {
  const { t } = useTranslation()
  const Component = withForm({
    initialValues: {
      ...initialValues,
      new_password: '',
      new_password2: ''
    },
    validationSchema: SecurityResetPwdStep2Schema,
    next: 'securityResetPwdStep2',
    onReady: ({ values }) => {},
    onSuccess: ({ values, data }) => {
      setTab('success')
      handleClick && handleClick({ values, data })
    },
    onError: ({ error, values }) => {
      error && Toast.fail(error.message, 2)
    }
  })(({ handleSubmit, errors, touched, values, setFieldValue, ...props }) => {
    return (
      <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <CenterFlex
          flexDirection="column"
          bg="#fff"
          borderRadius="8px"
          padding="10px"
        >
          <SecurityField
            values={values}
            errors={errors}
            touched={touched}
            setFieldValue={setFieldValue}
            _security_question={values?.security_question}
            _security_reminder={values?.security_reminder}
          />
          <FormField
            label={t('新密码')}
            placeholder={t('请输入新密码')}
            name="new_password"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />
          <FormField
            label={t('确认密码')}
            placeholder={t('请再次输入新密码')}
            name="new_password2"
            type="password"
            errors={errors}
            touched={touched}
            icon="password"
          />
          <CenterFlex
            bg={'active'}
            height="40px"
            borderRadius="8px"
            width="110px"
          >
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
          <HelpServer mt="10px" />
        </CenterFlex>
      </Form>
    )
  })
  return <Component />
}

const SecurityMap = {
  SecurityNameVerify,
  SecurityResetPwd,
  success: Success
}

const Security = () => {
  const [tab, setTab] = useState('SecurityNameVerify')
  const { security_question, security_reminder } = useSelector(
    state => state.user
  )
  const [initialValues, setInitialValues] = useState({
    usename: '',
    security_question: security_question || '',
    security_reminder: security_reminder || ''
  })
  const Component = SecurityMap[tab]
  const { startLogin } = useStartBehavior()
  return (
    <CenterFlex
      flexDirection="column"
      height="auto"
      width="400px"
      margin="0 auto"
    >
      <Component
        setTab={setTab}
        initialValues={initialValues}
        setInitialValues={setInitialValues}
        handleClick={data => {
          if (tab === 'success') {
            startLogin()
          }
        }}
      />
    </CenterFlex>
  )
}

export default () => {
  const [visible, setVisible] = useState(false)
  const [tab, setTab] = useState('')
  const [step, setStep] = useState('nameverify')
  const [amountType, setAmountType] = useState('small')
  const [data, setData] = useState({
    address: '',
    amount: '',
    v_code: ''
  })
  const { t } = useTranslation()
  return (
    <Layout>
      <TitleTop titleTop={'安全中心'} title={'找回密码'} />

      {step === 'verify' && data?.ttl > 0 && (
        <TimeRemind countTime={data?.ttl || 0} />
      )}
      {tab === '' && <Choose handleClick={r => setTab(r)} />}
      {tab === 'already' && <Already tab={tab} setTab={setTab} />}
      {['transfer', 'recharge'].includes(tab) && (
        <Transfer
          step={step}
          amountType={amountType}
          tab={tab}
          data={data}
          setStep={setStep}
          setData={setData}
          setTab={setTab}
          setVisible={setVisible}
        />
      )}
      {tab === 'security' && <Security />}
      <MessageModel
        mask={visible}
        model={visible}
        title={t('温馨提示')}
        buttonShow={false}
        Contents={SelectedModal}
        hideMaskClick={() => {
          setVisible(false)
        }}
        hideClick={type => {
          setVisible(false)
          // setTab('transfer')
          setAmountType(type)
          setStep('verify')
        }}
        style={{
          height: 'auto',
          width: '86%',
          background: 'none'
        }}
      />
    </Layout>
  )
}
