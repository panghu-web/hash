/**
 * 设置电子邮箱弹出框
 */

import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import styled from 'styled-components'
import MessageModel from './MessageModel'
import { AroundFlex } from '../Flex'
import { TextInput as Input, ErrorText } from '../Input'
import Button from '../Button'
import { InputLabel } from '../Text'
import { sendCode } from 'slices/register'
import { setPhone } from 'slices/user'

const Layout = styled.div`
  width: 90%;
`
const ContentsLayout = styled.div`
  width: 90%;
  margin: 10px auto 20px;
`
const ButtonBox = styled.div`
  width: 90%;
  margin: 0 auto;
`
const TextInput = styled(Input)`
  ::-webkit-input-placeholder {
    color: rgb(228, 228, 228);
  }
  padding-left: 0px;
`
const InputBox = styled(AroundFlex)`
  height: 70px;
  align-items: flex-start;
  flex-direction: column;
  margin: px 0;
`

const Contents = ({ changeModel }) => {
  const dispatch = useDispatch()
  const [error, setError] = useState('')
  const { phone, changedPhone } = useSelector(state => state.user)
  const sendCodeClick = () => {
    dispatch(sendCode({ phone: changedPhone || phone }))
      .then(() => {
        changeModel('SuccessCode')
        setTimeout(() => {
          changeModel('PhoneConfirm')
        }, 500)
      })
      .catch(({ message }) => {
        setError(String(message))
      })
  }
  return (
    <ContentsLayout>
      <InputBox>
        <InputLabel label="手机" />
        <TextInput
          placeholder="请输入手机号"
          defaultValue={phone}
          onChange={e => {
            let value = e.target.value.replace(/[^\d]/gi, '')
            e.target.value = value.substring(0, 11)
            dispatch(setPhone({ changedPhone: e.target.value }))
          }}
        />
      </InputBox>
      <ErrorText>{error}</ErrorText>
      <ButtonBox>
        <Button variant="primary" mt="3" onClick={() => sendCodeClick()}>
          发送验证码
        </Button>
      </ButtonBox>
    </ContentsLayout>
  )
}

const SetPhone = ({ changeModel, ...props }) => {
  return (
    <Layout>
      <MessageModel
        changeModel={changeModel}
        mask={true}
        title="绑定手机"
        Contents={Contents}
        buttonShow={false}
        hideMaskClick={() => changeModel('')}
        hideClick={() => changeModel('')}
        style={{ width: '90%', height: 'auto' }}
        {...props}
      />
    </Layout>
  )
}

export default SetPhone
