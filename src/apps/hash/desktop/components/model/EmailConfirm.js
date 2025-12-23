/**
 * 邮箱验证通过弹框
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
  margin: 0 auto 10px;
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
    <TextHelp>
      <CommonSpan active>
        已成功将激活链接发送到了您的邮箱，接收可能会稍有延迟，请注意查收。
      </CommonSpan>
    </TextHelp>
  </ContentsLayout>
)

const EmailConfirm = ({ changeModel }) => (
  <Layout>
    <MessageModel
      mask={true}
      title="提示"
      Contents={Contents}
      confirm={'确定'}
      confirmHandClick={() => changeModel('')}
      hideMaskClick={() => changeModel('')}
      hideClick={() => changeModel('')}
      style={{ width: '90%', height: 'auto' }}
    />
  </Layout>
)

export default EmailConfirm
