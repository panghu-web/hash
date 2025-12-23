/**
 *
 * 修改登录密码弹出框
 */

import React from 'react'
import styled from 'styled-components'
import MessageModel from './MessageModel'
import { CommonSpan } from '../Text'
import CenterFlex, { BetweenFlex } from '../Flex'
import { BindPasswordField } from '../form/BasicInfoForm'
import withBindForm from 'hoc/withBindForm'
import { PasswordSchema } from 'schema'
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
const ButtonBox = styled(BetweenFlex)`
  margin: 30px auto 0;
`
const Tip = () => (
  <TipLayout>
    <CommonSpan fontSize="0">
      建议您不定期更换登录密码，且不要以生日，电话号码等作为登陆密码，防止盗号！
    </CommonSpan>
  </TipLayout>
)

const BindPasswordForm = ({ handleSubmit, changeModel }) => {
  return (
    <Form
      onSubmit={handleSubmit}
      style={{ width: '100%', margin: '10px 0 20px' }}
    >
      <ContentsLayout>
        <Tip />
        <BindPasswordField />
        <ButtonBox>
          <Button
            variant="gray"
            style={{ border: 0 }}
            mr="1"
            onClick={() => changeModel('')}
          >
            取消
          </Button>
          <Button type="submit" variant="primary">
            确定
          </Button>
        </ButtonBox>
      </ContentsLayout>
    </Form>
  )
}

const Contents = withBindForm({
  initialValues: { old_password: '', new_password: '', new_password1: '' },
  next: 'changePassword',
  validationSchema: PasswordSchema,
  onSuccess: ({ changeModel }) => {
    changeModel('SuccessChangePassword')
  },
  onError: data => {
    alert('失败')
  }
})(BindPasswordForm)

const ChangeLoginPassword = ({ changeModel }) => (
  <Layout>
    <MessageModel
      changeModel={changeModel}
      mask={true}
      title="修改登录密码"
      Contents={Contents}
      buttonShow={false}
      hideMaskClick={() => changeModel('')}
      hideClick={() => changeModel('')}
      style={{ width: '90%', height: 'auto' }}
    />
  </Layout>
)

export default ChangeLoginPassword
