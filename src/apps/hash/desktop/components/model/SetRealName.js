/**
 * 实名认证弹框
 */

import React from 'react'
import styled from 'styled-components'
import MessageModel from './MessageModel'
import { TextHelp, CommonSpan } from '../Text'
import { ErrorText } from '../Input'
import { BindNameField } from '../form/BasicInfoForm'
import { NameConfirmSchema } from 'schema'
import { Form, ErrorMessage } from 'formik'
import withBindForm from 'hoc/withBindForm'
import Button from '../Button'

const Layout = styled.div`
  width: 95%;
`
const ContentsLayout = styled.div`
  width: 95%;
  margin: 0 auto;
`
const ButtonBox = styled.div`
  width: 90%;
  margin: 0 auto;
`

const BindNameForm = ({ handleSubmit }) => {
  return (
    <Form
      onSubmit={handleSubmit}
      style={{ width: '100%', margin: '10px 0 20px' }}
    >
      <ContentsLayout>
        <TextHelp>
          <CommonSpan active>
            按要求填写真实姓名，真实姓名必须与银行卡开户姓名一致，否则将不能提款。
          </CommonSpan>
        </TextHelp>
        <TextHelp>
          <CommonSpan active>实名信息一旦录入，将不再允许修改！</CommonSpan>
        </TextHelp>
        <BindNameField />
        <ErrorMessage name={'real_name'} component={ErrorText} />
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
  initialValues: { real_name: '' },
  next: 'confirmIdent',
  validationSchema: NameConfirmSchema,
  onSuccess: ({ changeModel }) => {
    changeModel('IndentConfirm')
  },
  onError: data => {
    alert('失败')
  }
})(BindNameForm)

const SetRealName = ({ changeModel, ...props }) => (
  <Layout>
    <MessageModel
      changeModel={changeModel}
      mask={true}
      title="实名认证"
      Contents={Contents}
      buttonShow={false}
      hideMaskClick={() => changeModel('')}
      hideClick={() => changeModel('')}
      style={{ width: '90%', height: 'auto' }}
      {...props}
    />
  </Layout>
)

export default SetRealName
