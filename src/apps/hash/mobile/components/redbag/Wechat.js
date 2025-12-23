import React from 'react'
import styled from 'styled-components'
import withBindForm from 'hoc/withBindForm'
import { WechatRedPackets } from 'schema'
import { Form, ErrorMessage, Field } from 'formik'
import { TextInput as Input, ErrorText } from '../Input'
import withField from 'hoc/withField'
import { userJobs } from 'slices/jobs'

const Img = {
  bg: require('../../assets/img/redbag/wechat.png'),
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
  padding-top: 130px;
  box-sizing: border-box;
`
const Little = styled.div`
  width: 80%;
  height: 35px;
  background: rgba(0, 0, 0, 0.5);
  margin: 0 auto;
  border-radius: 5px;
`
const Bind = styled.button`
  width: 100px;
  height: 35px;
  margin: 20px auto 10px;
  background: url(${Img.bind}) no-repeat;
  background-size: 100%;
  display: block;
  border: none;
`
const NextTime = styled.div`
  display: block;
  width: 100px;
  height: 35px;
  background: rgba(255, 255, 255, 0);
  border: 1px solid rgba(237, 204, 94, 1);
  color: #edcc5e;
  border-radius: 5px;
  margin: 0 auto;
  text-align: center;
  line-height: 35px;
  box-sizing: border-box;
`
const TextInput = styled(Input)`
  ::-webkit-input-placeholder {
    color: rgb(228, 228, 228);
  }
  padding-left: 0px;
  border: none !important;
  height: 33px !important;
`
const TextField = withField(TextInput)
const Wechat = ({ changeModel, handleSubmit, ...props }) => {
  return (
    <Form onSubmit={handleSubmit}>
      <All changeModel={changeModel} mask="true">
        <Box>
          <Center>
            <Little>
              <Field
                name={'wechat'}
                placeholder={'请输入微信号'}
                component={TextField}
              />
            </Little>
            <ErrorMessage
              name={'wechat'}
              component={ErrorText}
              style={{ color: 'black', textAlign: 'center' }}
            />
            <Bind type="submit" />
            <NextTime
              onClick={() => {
                changeModel('')
              }}
            >
              下次填写
            </NextTime>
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
  initialValues: { wechat: '' },
  next: 'userInfoUpdate',
  validationSchema: WechatRedPackets,
  onSuccess: ({ changeModel, ...props }) => {
    props.dispatch(userJobs({ filters: {} })).catch(console.error)
    changeModel('SuccessChangePassword')
  },
  onError: data => {
    alert('失败')
  }
})(Wechat)
