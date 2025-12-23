/**
 * 账号注册表单
 */

import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { Form } from 'formik'
import { navigate } from '@reach/router'
import { RegisterSchema, CaptchaRegisterSchema } from 'schema/register'
import withField from 'hoc/withField'
import { withRegisterForm } from 'components/Form/Register'
import { CommonSpan } from '../Text'
import { BoxInput } from '../Input'
import Button from '../Button'
import { fetchCaptchaImg } from 'slices/login'
import CaptchaImg from './CaptchaImg'
import { useSelector } from 'react-redux'
import Flex from 'components/Flex'
import Toast from '../Toast'

const registerImg = {
  check: require('../../assets/img/register/check.svg')
}
export const InputView = styled(Flex)`
  margin: 20px 0;
  justify-content: space-between;
`

const PhoneInput = styled.input`
  height: 30px;
  width: 80%;
  background: none !important;
  border: none !important;
  box-sizing: border-box;
  font-size: 12px;
  color: white;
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
          <img src={registerImg.check} alt="" />
        </div>
      )}
    </CheckBox>
  )
}

export const PhoneField = withField(PhoneInput)
/**
 * 账号
 */
const UserName = () => (
  <InputView>
    <BoxInput name="username" placeholder="账号" autoFocus />
  </InputView>
)

/**
 * 密码
 */
const Password = () => (
  <InputView>
    <BoxInput name="password" type="password" placeholder="密码" />
  </InputView>
)
/**
 * 手机号
 */
const Phone = () => (
  <InputView>
    <BoxInput
      name="phone"
      placeholder="手机号"
      onChange={e => {
        let value = e.target.value.replace(/[^\d]/gi, '')
        e.target.value = value.substring(0, 11)
      }}
      onBlur={e => {
        let value = e.target.value.replace(/[^\d]/gi, '')
        e.target.value = value.substring(0, 11)
      }}
    />
  </InputView>
)

/**
 * 验证码
 */
const Captcha = () => (
  <InputView>
    <Flex>
      <BoxInput name="captcha" placeholder="验证吗" />
      <CaptchaImg w="50vw" h="40px" />
    </Flex>
  </InputView>
)
/**
 *
 * @param {开户条约} param0
 */
export const Treaty = ({ treatyFlag, setTreatyFlag }) => (
  <Flex height="14px" mt="22px">
    <CheckBoxC
      checked={treatyFlag}
      onChange={() => setTreatyFlag(!treatyFlag)}
    />
    <CommonSpan fontSize="0" pl="2" mr="1">
      我已经届满合法游戏年龄,且同意各项
    </CommonSpan>
    <CommonSpan
      active
      fontSize="0"
      onClick={() => {
        navigate('/help/login-help')
      }}
    >
      开户条约
    </CommonSpan>
  </Flex>
)

const NumberRegister = ({
  isSubmitting,
  handleSubmit,
  loading = false,
  errors = {},
  dispatch,
  values,
  captchaImg,
  ...props
}) => {
  const [treatyFlag, setTreatyFlag] = useState(true)
  return (
    <Form onSubmit={handleSubmit}>
      <UserName />
      <Password />
      <Phone />
      {captchaImg !== null && <Captcha />}
      <Treaty treatyFlag={treatyFlag} setTreatyFlag={setTreatyFlag} />
      <Button
        type="submit"
        my="20px"
        disabled={isSubmitting}
        style={{
          border: 'none',
          height: '48px'
        }}
        variant={
          values.username && values.phone && values.password
            ? 'primary'
            : 'lightGray'
        }
        onClick={() => {
          const errorsText = Object.values(errors).join(',')
          errorsText && Toast.error(errorsText)
        }}
      >
        {isSubmitting ? '注册中...' : ' 创建账户'}
      </Button>
    </Form>
  )
}

const RegisterTrans = withRegisterForm({
  initialValues: { username: '', password: '', phone: '', captcha: '' },
  validationSchema: ({ captchaImg }) =>
    captchaImg !== null ? CaptchaRegisterSchema : RegisterSchema,
  next: 'register',
  onError: ({ props }) => {
    props.dispatch(fetchCaptchaImg()).catch(console.warn)
  },
  onSuccess: ({ props }) => {
    console.log(props)
    navigate('/registerSuccess')
  }
})(NumberRegister)

const RegisterModel = ({ dispatch }) => {
  const { captchaImg } = useSelector(state => state.login)
  useEffect(() => {
    dispatch(fetchCaptchaImg()).catch(console.warn)
  }, [dispatch])
  return <RegisterTrans dispatch={dispatch} captchaImg={captchaImg} />
}
export default RegisterModel
