/**
 * 用户账号登录表单
 */

import React, { useState, useEffect, createContext, useContext } from 'react'
import { useSelector } from 'react-redux'
import styled from 'styled-components'
import { Form } from 'formik'
import { navigate } from '@reach/router'
import withLogin from 'hoc/withLogin'
import CenterFlex from '../Flex'
import { CommonSpan, TextHelp } from '../Text'
import { CaptchaLoginSchema, LoginSchema } from 'schema/login'
import { BoxInput } from '../Input'
import Button from '../Button'
import CaptchaImg from './CaptchaImg'
import Flex from 'components/Flex'
import MessageModel from '../model/MessageModel'
import withServer from 'hoc/withServer'
import Space from 'components/Space'
import { fetchCaptchaImg } from 'slices/login'
import ForgetPasswordUsernameModal from '../model/ForgetPasswordUsername'
import Toast from '../Toast'

const IMAGES = {
  check: require('../../assets/img/register/check.svg')
}
export const InputView = styled(Flex)`
  margin: 20px 0;
  justify-content: space-between;
`

const CheckBox = styled.div`
  width: 14px;
  height: 14px;
  background-color: ${p => p.theme.colors.active};
  flex-grow: 0;
  border-radius: 2px;
  padding: 0 2px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  img {
    width: 100%;
    height: 100%;
  }
`
const CheckBoxC = ({ checked, onChange }) => {
  return (
    <CheckBox onClick={onChange}>
      {checked && (
        <div>
          <img src={IMAGES.check} alt="" />
        </div>
      )}
    </CheckBox>
  )
}

const ForgetPassword = styled(CommonSpan)`
  margin-left: auto;
`
/**
 * 用户名表单
 */
const Username = ({ setFieldValue }) => {
  const name = localStorage.getItem('info')
    ? JSON.parse(localStorage.getItem('info')).username
    : ''
  const pass = localStorage.getItem('info')
    ? JSON.parse(localStorage.getItem('info')).password
    : ''
  useEffect(() => {
    setFieldValue('username', name)
    setFieldValue('password', window.atob(pass))
  }, [name, pass, setFieldValue])
  return (
    <InputView>
      <BoxInput name={'username'} placeholder="账号" autoFocus />
    </InputView>
  )
}

/**
 * 验证码
 */
const Captcha = () => (
  <InputView>
    <Flex>
      <BoxInput name={'captcha'} placeholder="验证码" />
      <Space ml="15px" />
      <CaptchaImg w="50vw" h="40px" />
    </Flex>
  </InputView>
)

/**
 * 密码表单
 */

const Password = () => (
  <InputView>
    <BoxInput type="password" name={'password'} placeholder="密码" />
  </InputView>
)
const NumberLoginForm = ({
  isSubmitting,
  handleSubmit,
  dispatch,
  captchaImg,
  setFieldValue,
  activeTab,
  values,
  errors
}) => {
  const [checked, setChecked] = useState(true)
  const value = JSON.parse(localStorage.getItem('c'))
  const c = {
    checked: true
  }
  useEffect(() => {
    if (value && value.checked) {
      setChecked(true)
    }
    checked && localStorage.setItem('c', JSON.stringify(c))
  }, [value, c, checked])

  const { setForgetModalVisible } = useContext(LoginModelContext)

  return (
    <Form onSubmit={handleSubmit}>
      <Username setFieldValue={setFieldValue} checked={checked} />
      <Password setFieldValue={setFieldValue} />
      {captchaImg !== null && <Captcha />}
      <Flex>
        {activeTab === 'Number' && (
          <CheckBoxC
            checked={checked}
            onChange={() => {
              setChecked(!checked)
              if (checked) {
                localStorage.removeItem('c')
                localStorage.removeItem('info')
              } else {
                localStorage.setItem('c', JSON.stringify(c))
              }
            }}
          />
        )}
        <CommonSpan fontSize="1" ml="1">
          记住密码
        </CommonSpan>
        <ForgetPassword active onClick={() => setForgetModalVisible(true)}>
          忘记账户/密码?
        </ForgetPassword>
      </Flex>
      <Button
        disabled={isSubmitting}
        my="20px"
        variant={values.username && values.password ? 'primary' : 'lightGray'}
        style={{
          border: 0,
          height: '48px'
        }}
        onClick={() => {
          const errorsText = Object.values(errors).join(',')
          errorsText && Toast.error(errorsText)
        }}
      >
        {isSubmitting ? '登陆中...' : '立即登录'}
      </Button>
    </Form>
  )
}

const ContentsLayout = styled.div`
  width: 100%;
  padding: 20px 10px 10px;
  box-sizing: border-box;
`
const ButtonBox = styled(CenterFlex)`
  width: 100%;
  height: 30px;
  margin: 25px 0 10px;
`
const Box = styled(CenterFlex)`
  width: 45%;
`
const ServiceLink = withServer(ButtonBox)
const Contents = ({ ConfirmModel }) => {
  return (
    <ContentsLayout>
      <TextHelp textAlign="center">
        <CommonSpan color="help">账号已被停用，请联系在线客服！</CommonSpan>
      </TextHelp>
      <ServiceLink>
        <Box>
          <Button
            variant="secondary"
            style={{ border: 'none', background: '#edcc5e', color: '#5d2c14' }}
            onClick={() => ConfirmModel()}
          >
            联系在线客服
          </Button>
        </Box>
      </ServiceLink>
    </ContentsLayout>
  )
}

const LoginTrans = withLogin({
  initialValues: { username: '', password: '', captcha: '' },
  next: 'login',
  validationSchema: ({ captchaImg }) =>
    captchaImg !== null ? CaptchaLoginSchema : LoginSchema,
  onSuccess: ({ props }) => {
    navigate('/')
  },
  onError: ({ props, error }) => {
    props.dispatch(fetchCaptchaImg()).catch(console.warn)
    if (error.message === '账号已被停用，请联系在线客服') {
      props.setOpen && props.setOpen(true)
    }
  }
})(NumberLoginForm)

const LoginModelContext = createContext()

const LoginModel = ({ dispatch, activeTab }) => {
  const [open, setOpen] = useState(false)
  const { captchaImg } = useSelector(state => state.login)
  useEffect(() => {
    dispatch(fetchCaptchaImg()).catch(console.warn)
  }, [dispatch])

  const [forgretModalVisible, setForgetModalVisible] = useState(false)
  return (
    <>
      <LoginModelContext.Provider value={{ setForgetModalVisible }}>
        <LoginTrans
          activeTab={activeTab}
          setOpen={setOpen}
          dispatch={dispatch}
          captchaImg={captchaImg}
        />
      </LoginModelContext.Provider>
      <MessageModel
        ConfirmModel={() => setOpen(false)}
        mask={open}
        title="提示"
        Contents={Contents}
        buttonShow={false}
        hideMaskClick={() => setOpen(false)}
        hideClick={() => setOpen(false)}
        style={{ width: '90%', height: 'auto', background: '#222' }}
      />
      <ForgetPasswordUsernameModal
        visible={forgretModalVisible}
        onClose={() => setForgetModalVisible(false)}
      />
    </>
  )
}

export default LoginModel
