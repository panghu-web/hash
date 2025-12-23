/**
 * 手机注册
 */

import React, { useState } from 'react'
import styled from 'styled-components'
import { Form } from 'formik'
import { navigate } from '@reach/router'
import { withRegisterForm } from 'components/Form/Register'
import { phone, PhoneRegisterSchema } from 'schema/register'
import withCounter from 'hoc/withCounter'
import { CommonSpan } from '../Text'
import Flex from 'components/Flex'
import { BetweenFlex } from '../Flex'
import Button from '../Button'
import { BoxInput } from '../Input'
import Toast from '../Toast'
const registerImg = {
  check: require('../../assets/img/register/check.svg')
}
export const InputView = styled(Flex)`
  margin: 20px 0;
  justify-content: space-between;
`

const SenCodes = styled(Button)`
  width: 94px;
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

const CounterButton = withCounter(SenCodes, {})

/**
 * 手机号
 */
const Phone = () => (
  <InputView>
    <BoxInput
      onChange={e => {
        let value = e.target.value.replace(/[^\d]/gi, '')
        e.target.value = value.substring(0, 11)
      }}
      onBlur={e => {
        let value = e.target.value.replace(/[^\d]/gi, '')
        e.target.value = value.substring(0, 11)
      }}
      name="username"
      placeholder="手机号"
      autoFocus
    />
  </InputView>
)

/**
 * 验证码
 */
const Code = ({ counter, handleSendCode, setCounter }) => (
  <InputView>
    <BetweenFlex alignItems="end">
      <BoxInput
        onChange={e => {
          let value = e.target.value.replace(/[^\d]/gi, '')
          e.target.value = value.substring(0, 6)
        }}
        onBlur={e => {
          let value = e.target.value.replace(/[^\d]/gi, '')
          e.target.value = value.substring(0, 6)
        }}
        name="code"
        placeholder="短信验证码"
      />

      {counter ? (
        <CounterButton
          disabled={true}
          variant="primary"
          handleDone={() => {
            setCounter(false)
          }}
        />
      ) : (
        <Button
          style={{
            color: '#fff',
            backgroundColor: 'rgba(206, 192, 179, 1)',
            border: 'none',
            fontSize: '12px',
            borderRadius: '3px',
            padding: '0 20px',
            flexShrink: 0
          }}
          width="auto"
          height="48px"
          ml="2"
          type={'button'}
          onClick={() => {
            handleSendCode()
          }}
        >
          发送验证码
        </Button>
      )}
    </BetweenFlex>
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
const PhoneRegister = ({
  isSubmitting,
  handleSubmit,
  labelProps = { width: 52 },
  loading = false,
  errors = {},
  values,
  setFieldTouched,
  setFieldError,
  ...props
}) => {
  // 显示倒计时状态标记
  const [counter, setCounter] = useState(false)
  // 校验是否能发送验证码
  const handleSendCode = () => {
    setFieldTouched('username', true)
    phone
      .validateUserPhone()
      .validate(values.username)
      .then(value => {
        props
          .sendCode(value)
          .then(() => {
            setCounter(true)
          })
          .catch(console.warn)
      })
      .catch(() => {
        setFieldError('username', '手机号码已注册')
      })
  }
  const [treatyFlag, setTreatyFlag] = useState(true)
  return (
    <Form onSubmit={handleSubmit}>
      <Phone />
      <Code
        counter={counter}
        handleSendCode={handleSendCode}
        setCounter={setCounter}
      />
      <Treaty treatyFlag={treatyFlag} setTreatyFlag={setTreatyFlag} />
      <Button
        type="submit"
        width="100%"
        my="20px"
        disabled={isSubmitting}
        style={{
          border: 'none',
          height: '48px'
        }}
        variant={values.username && values.code ? 'primary' : 'lightGray'}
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
export default withRegisterForm({
  initialValues: { username: '', code: '' },
  validationSchema: PhoneRegisterSchema,
  next: 'phoneRegister',
  onSuccess: ({ props }) => {
    navigate('/user/deposit')
  }
})(PhoneRegister)
