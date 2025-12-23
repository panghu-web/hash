/**
 * 修改提款密码弹窗
 */

import React from 'react'
import styled from 'styled-components'
import MessageModel from './MessageModel'
import { CommonSpan } from '../Text'
import CenterFlex from '../Flex'
import { BindWithdrawPasswordField } from '../form/BasicInfoForm'
import withBindForm from 'hoc/withBindForm'
import { FoundPasswordSchema } from 'schema'
import { Form } from 'formik'
import Button from '../Button'

const Layout = styled.div`
  width: 90%;
`
const ContentsLayout = styled.div`
  width: 90%;
  margin: 0 auto;
`
const TipLayout = styled(CenterFlex)``
const ButtonBox = styled.div`
  width: 90%;
  margin: 0 auto;
`

const Tip = () => (
  <TipLayout>
    <CommonSpan active>
      提款密码在您发起账户提款,以及绑定银行卡时使用,为您的资金保驾护航
    </CommonSpan>
  </TipLayout>
)

const BindWithdrawForm = ({ handleSubmit }) => {
  return (
    <Form
      onSubmit={handleSubmit}
      style={{ width: '100%', margin: '10px 0 20px' }}
    >
      <ContentsLayout>
        <Tip />
        <BindWithdrawPasswordField />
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
  initialValues: { old_pass: '', pass1: '', pass2: '' },
  next: 'changeWhPassword',
  validationSchema: FoundPasswordSchema,
  onSuccess: ({ changeModel }) => {
    changeModel('SuccessChangePassword')
  },
  onError: data => {
    alert('失败')
  }
})(BindWithdrawForm)

const EmailConfirm = ({ changeModel }) => (
  <Layout>
    <MessageModel
      changeModel={changeModel}
      mask={true}
      title="修改提款密码"
      Contents={Contents}
      buttonShow={false}
      hideMaskClick={() => changeModel('')}
      hideClick={() => changeModel('')}
      style={{ width: '90%', height: 'auto' }}
    />
  </Layout>
)

export default EmailConfirm
