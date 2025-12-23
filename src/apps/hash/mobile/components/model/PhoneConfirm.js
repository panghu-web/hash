/**
 * 输入验证码弹框
 */

import React from 'react'
import styled from 'styled-components'
import MessageModel from './MessageModel'
import { BindPhoneConfirmField } from '../form/BasicInfoForm'
import { VerCodeSchema } from 'schema'
import { Form } from 'formik'
import Button from '../Button'
import { CommonSpan } from '../Text'
import { useSelector } from 'react-redux'
import withBindForm from 'hoc/withBindForm'

const Layout = styled.div`
  width: 90%;
`
const ContentsLayout = styled.div`
  width: 90%;
  margin: 0 auto;
`
const TipLayout = styled.div`
  height: 38px;
  margin-top: 10px;
`
const ButtonBox = styled.div`
  width: 90%;
  margin: 0 auto;
`

const Tip = ({ phone }) => (
  <TipLayout>
    <CommonSpan>我们已向手机号码：</CommonSpan>
    <CommonSpan active>{phone}</CommonSpan>
    <CommonSpan>发送验证码，请填写验证码，验证码10分钟内有效。</CommonSpan>
  </TipLayout>
)

const BindPhoneConfirmForm = ({ handleSubmit }) => {
  const info = useSelector(state => state.user)
  return (
    <Form
      onSubmit={handleSubmit}
      style={{ width: '100%', margin: '10px 0 20px' }}
    >
      <ContentsLayout>
        <Tip phone={info.changedPhone || info.phone} />
        <BindPhoneConfirmField />
        <ButtonBox>
          <Button type="submit" variant="primary" mt="3">
            确定
          </Button>
        </ButtonBox>
      </ContentsLayout>
    </Form>
  )
}

const Contents = withBindForm({
  initialValues: { password: '', vercode: '', phone: '' },
  validationSchema: VerCodeSchema,
  next: 'confirmPhone',
  onSuccess: ({ changeModel }) => {
    changeModel('BindPhone')
  },
  onError: data => {}
})(BindPhoneConfirmForm)

const PhoneConfirm = ({ changeModel }) => (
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
    />
  </Layout>
)

export default PhoneConfirm
