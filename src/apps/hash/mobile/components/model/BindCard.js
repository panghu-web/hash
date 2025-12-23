/**
 * 绑卡成功显示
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
      <CommonSpan>恭喜您!</CommonSpan>
    </TextHelp>
    <TextHelp textAlign="center">
      <CommonSpan active>绑定银行卡成功！</CommonSpan>
    </TextHelp>
  </ContentsLayout>
)

const BindCard = ({ mask, hideMaskClick, confirmHandClick }) => (
  <Layout>
    <MessageModel
      mask={mask}
      title="提示"
      Contents={Contents}
      confirm={'确定'}
      hideMaskClick={() => hideMaskClick()}
      confirmHandClick={() => confirmHandClick()}
      hideClick={() => hideMaskClick()}
      style={{ width: '90%', height: 'auto' }}
    />
  </Layout>
)

export default BindCard
