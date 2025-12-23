import React, { useState } from 'react'
import styled from 'styled-components'
import { Form, ErrorMessage, Field } from 'formik'
import Toast from '../Toast'
import { CommonSpan } from '../Text'
import withBindForm from 'hoc/withBindForm'
import { BindPhoneSchema } from 'schema'
import withField from 'hoc/withField'
import { AroundFlex, BetweenFlex } from '../Flex'
import withCounter from 'hoc/withCounter'
import Button from '../Button'
import { ErrorText } from '../Input'
import { userJobs } from 'slices/jobs'

const Img = {
  bg: require('../../assets/img/redbag/phone.png'),
  close: require('../../assets/img/redbag/close.png'),
  bind: require('../../assets/img/redbag/bind.png')
}
const All = styled.div`
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2;
  display: ${props => (props.mask ? 'block' : 'none')};
`
const Box = styled.div`
  width: 100%;
  height: 344px;
  background: url(${Img.bg}) no-repeat;
  background-size: 100%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 3;
`
const Close = styled.div`
  width: 30px;
  height: 30px;
  background: url(${Img.close}) no-repeat;
  background-size: 100%;
  position: absolute;
  top: 50%;
  right: 50%;
  transform: translate(525%, -525%);
  z-index: 3;
`
const Center = styled.div`
  width: 60%;
  height: 100%;
  margin: 0 auto;
  padding-top: 110px;
  box-sizing: border-box;
`
const Little = styled.div`
  width: 80%;
  height: 35px;
  line-height: 35px;
  background: rgba(0, 0, 0, 0.5);
  margin: 0 auto;
  border-radius: 5px;
  margin-bottom: 10px;
  color: white;
`
const Bottom = styled(AroundFlex)`
  width: 80%;
  margin: 0 auto;
  height: 35px;
`
const Bind = styled.button`
  width: 100%;
  height: 100%;
  background: url(${Img.bind}) no-repeat;
  background-size: 100% 100%;
  display: block;
  border: none;
`
const NextTime = styled.div`
  width: 45%;
  height: 35px;
  background: rgba(255, 255, 255, 0);
  border: 1px solid rgba(237, 204, 94, 1);
  color: #edcc5e;
  border-radius: 5px;
  text-align: center;
  line-height: 35px;
  box-sizing: border-box;
`
const TextInput = styled.input`
  width: 100%;
  height: 30px;
  background: none !important;
  border: none !important;
  box-sizing: border-box;
  font-size: 12px;
  padding: 0 5px;
  color: #edcc5e;
  ::-webkit-input-placeholder {
    color: #e4e4e4;
  }
`
const InputLayout = styled(AroundFlex)`
  height: auto;
  flex-direction: column;
  align-items: flex-start;
  margin: 10px 0;
`
const SenCodes = styled(Button).attrs({
  type: 'button'
})`
  width: 94px;
  color: #900000;
  background: #edcc5e;
  border: none;
  font-size: 12px;
  width: 94px;
  height: 100%;
  box-sizing: border-box;
  border-radius: 0 !important;
  border-top-right-radius: 5px !important;
  border-bottom-right-radius: 5px !important;
`
const SendCodeButton = styled(Button).attrs({
  variant: 'primary',
  type: 'button'
})`
  color: #900000;
  background: #edcc5e;
  border: none;
  font-size: 12px;
  width: 94px;
  height: 100%;
  box-sizing: border-box;
  border-radius: 0 !important;
  border-top-right-radius: 5px !important;
  border-bottom-right-radius: 5px !important;
`
export const TextField = withField(TextInput)
const Phone = () => (
  <Field
    name={'phone'}
    placeholder={'请输入您的手机号码'}
    component={TextField}
    onChange={e => {
      let value = e.target.value.replace(/[^\d]/gi, '')
      e.target.value = value.substring(0, 11)
    }}
    onBlur={e => {
      let value = e.target.value.replace(/[^\d]/gi, '')
      e.target.value = value.substring(0, 11)
    }}
  />
)

const CounterButton = withCounter(SenCodes, {})

const Code = ({ counter, handleSendCode, setCounter }) => (
  <InputLayout>
    <BetweenFlex height="36px">
      <Field
        name={'vercode'}
        placeholder={'请输入验证码'}
        component={TextField}
        style={{ width: '70%', color: '#edcc5e' }}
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
        <SendCodeButton
          onClick={() => {
            handleSendCode()
          }}
        >
          发送验证码
        </SendCodeButton>
      )}
    </BetweenFlex>
  </InputLayout>
)

const BindPhone = ({
  changeModel,
  setFieldTouched,
  errors,
  values,
  setFieldError,
  handleSubmit,
  ...props
}) => {
  const [counter, setCounter] = useState(false)
  const handleSendCode = () => {
    setFieldTouched('phone', true)
    if (!errors.phone && values.phone) {
      setCounter(true)
      props.sendCode({ phone: values.phone }).catch(error => {
        setFieldError('vercode', error ? error.message : '未知错误')
        console.warn(error)
      })
    } else {
      setFieldError('phone', '无效的手机号')
    }
  }
  return (
    <Form onSubmit={handleSubmit}>
      <All mask="true" changeModel={changeModel}>
        <Box>
          <Center>
            <Little
              style={{
                fontSize: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                padding: '0 5px',
                boxSizing: 'border-box'
              }}
            >
              <CommonSpan color="#e4e4e4">国家/地区</CommonSpan>
              <CommonSpan color="#edcc5e">中国大陆</CommonSpan>
            </Little>
            <Little>
              <Phone />
            </Little>
            <ErrorMessage
              name={'phone'}
              component={ErrorText}
              style={{ color: 'white', width: '80%', margin: '0 auto' }}
            />
            <Little>
              <Code
                errors={errors}
                counter={counter}
                handleSendCode={handleSendCode}
                setCounter={setCounter}
              />
            </Little>
            <ErrorMessage
              name={'vercode'}
              component={ErrorText}
              style={{ color: 'white', width: '80%', margin: '0 auto' }}
            />
            <Bottom>
              <NextTime
                onClick={() => {
                  changeModel('')
                }}
              >
                下次填写
              </NextTime>
              <NextTime style={{ border: 'none', width: '50%' }}>
                <Bind type="submit" />
              </NextTime>
            </Bottom>
          </Center>
        </Box>
        <Close
          onClick={() => {
            changeModel('')
          }}
        />
      </All>
    </Form>
  )
}

export default withBindForm({
  initialValues: { id: '', phone: '', vercode: '' },
  next: 'bindPhone',
  validationSchema: BindPhoneSchema,
  onSuccess: ({ changeModel, ...props }) => {
    props.dispatch(userJobs({ filters: {} })).catch(console.error)
    changeModel('')
  },
  onError: data => {
    Toast.info(JSON.stringify(data))
  }
})(BindPhone)
