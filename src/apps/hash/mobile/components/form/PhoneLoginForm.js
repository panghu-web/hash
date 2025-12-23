/**
 *
 * 手机号登录
 */

import React, { useState } from 'react'
import styled from 'styled-components'
import { Form } from 'formik'
import { navigate } from '@reach/router'
import Toast from '../Toast'
import withCounter from 'hoc/withCounter'
import { withLogin } from 'hoc/withLogin'

import { BetweenFlex } from '../Flex'
import { PhoneLoginSchema } from 'schema/login'
import Button from '../Button'
import { BoxInput } from '../Input'
import Flex from 'components/Flex'
import ForgetPasswordUsernameModal from '../model/ForgetPasswordUsername'

const Layout = styled.div``
export const InputView = styled(Flex)`
  margin: 20px 0;
  justify-content: space-between;
`

const Tip = styled.p`
  text-align: right;
  font-size: 14px;
  color: ${p => p.theme.colors.active};
  margin: 0;
`
const SendCodeButton = styled(Button)`
  border: none;
  color: #fff;
  background-color: rgba(206, 192, 179, 1);
  font-size: 12px;
  padding: 0 20px;
  flex-shrink: 0;
  width: auto;
  height: 48px;
`

const SenCodes = styled(Button)`
  width: 94px;
`

const CounterButton = withCounter(SenCodes, {})

const Phone = () => (
  <InputView>
    <BoxInput name={'phone'} placeholder="手机号" autoFocus />
  </InputView>
)
const Code = ({ counter, handleSendCode, setCounter }) => (
  <InputView>
    <BetweenFlex alignItems="end">
      <BoxInput name={'code'} placeholder="短信验证码" />
      {counter ? (
        <CounterButton
          disabled={true}
          variant="primary"
          handleDone={() => {
            setCounter(false)
          }}
        />
      ) : (
        <SendCodeButton
          ml="2"
          onClick={() => {
            handleSendCode()
          }}
        >
          发送验证码
        </SendCodeButton>
      )}
    </BetweenFlex>
  </InputView>
)

const PhoneLogin = ({
  isSubmitting,
  handleSubmit,
  loading = false,
  errors,
  values,
  setFieldError,
  setFieldTouched,
  ...props
}) => {
  const [counter, setCounter] = useState(false)
  const handleSendCode = () => {
    setFieldTouched('phone', true)
    if (!errors.phone && values.phone) {
      setCounter(true)
      props.sendCode({ phone: values.phone }).catch(error => {
        Toast.info('发送成功', 1)
        setFieldError('code', error ? error.message : '未知错误')
        console.warn(error)
      })
    } else {
      setFieldError('phone', '无效的手机号')
    }
  }
  const [forgretModalVisible, setForgetModalVisible] = useState(false)
  return (
    <>
      <Form onSubmit={handleSubmit}>
        <Layout>
          <Phone />
          <Code
            errors={errors}
            counter={counter}
            handleSendCode={handleSendCode}
            setCounter={setCounter}
          />
          <Tip onClick={() => setForgetModalVisible(true)}>忘记账户/密码?</Tip>
          <Button
            type="submit"
            my="20px"
            disables={isSubmitting}
            variant={values.phone && values.code ? 'primary' : 'lightGray'}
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
        </Layout>
      </Form>
      <ForgetPasswordUsernameModal
        visible={forgretModalVisible}
        onClose={() => setForgetModalVisible(false)}
      />
    </>
  )
}

export default withLogin({
  initialValues: { phone: '', code: '' },
  validationSchema: PhoneLoginSchema,
  next: 'loginPhone',
  onSuccess: ({ props }) => {
    navigate('/')
  }
})(PhoneLogin)
