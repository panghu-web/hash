/**
 * 设置电子邮箱弹出框
 */

import React from 'react'
import styled from 'styled-components'
import MessageModel from './MessageModel'
import { ErrorText } from '../Input'
import { BindEmailField } from '../form/BasicInfoForm'
import withBindForm from 'hoc/withBindForm'
import { EmailConfirmSchema } from 'schema'
import { Form, ErrorMessage } from 'formik'
import Button from '../Button'
import { BetweenFlex } from '../Flex'

const Layout = styled.div`
  width: 90%;
  position: relative;
`
const ContentsLayout = styled.div`
  width: 90%;
  margin: 0 auto;
`
const ButtonBox = styled(BetweenFlex)`
  margin: 30px auto 0;
`

const BindEmailForm = ({ handleSubmit, changeModel }) => {
  return (
    <Form
      onSubmit={handleSubmit}
      style={{ width: '100%', margin: '10px 0 20px' }}
    >
      <ContentsLayout>
        <BindEmailField />
        <ErrorMessage name={'email'} component={ErrorText} />
        <ButtonBox>
          <Button
            style={{ border: 0 }}
            variant="gray"
            mr="1"
            onClick={() => changeModel('')}
          >
            取消
          </Button>
          <Button type="submit" variant="primary">
            提交
          </Button>
        </ButtonBox>
      </ContentsLayout>
    </Form>
  )
}

const Contents = withBindForm({
  initialValues: { email: '' },
  next: 'requestEmailConfirm',
  validationSchema: EmailConfirmSchema,
  onSuccess: ({ changeModel }) => {
    changeModel('EmailConfirm')
  },
  onError: data => {
    alert('失败')
  }
})(BindEmailForm)

const SetEmail = ({ changeModel, ...props }) => {
  return (
    <Layout>
      <MessageModel
        changeModel={changeModel}
        mask={true}
        title="设置电子邮箱"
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

export default SetEmail
