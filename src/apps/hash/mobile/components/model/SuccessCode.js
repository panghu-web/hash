/**
 * 短信发送成功弹窗
 */

import React from 'react'
import styled from 'styled-components'
import MessageModel from './MessageModel'
import { CommonSpan, TextHelp } from '../Text'
import FillImg from '../Img'

const Img = {
  check: require('../../assets/img/user/right.png')
}
const Layout = styled.div`
  width: 90%;
`
const ContentsLayout = styled.div`
  width: 90%;
`
const ImgBox = styled.div`
  width: 38px;
  height: 38px;
  margin: 10px auto;
`

const Contents = () => (
  <ContentsLayout>
    <ImgBox>
      <FillImg src={Img.check} />
    </ImgBox>
    <TextHelp textAlign="center">
      <CommonSpan active fontSize="16px">
        验证码已发送,请注意查收！
      </CommonSpan>
    </TextHelp>
  </ContentsLayout>
)

const SuccessCode = ({ hideMaskClick }) => (
  <Layout>
    <MessageModel
      mask={true}
      title="提示"
      buttonShow={false}
      Contents={Contents}
      hideMaskClick={() => hideMaskClick()}
      hideClick={() => hideMaskClick()}
      style={{ width: '90%', height: 'auto' }}
    />
  </Layout>
)

export default SuccessCode
