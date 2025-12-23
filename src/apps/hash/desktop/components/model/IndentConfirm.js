/**
 * 实名认证通过弹框
 */

import React from 'react'
import styled from 'styled-components'
import MessageModel from './MessageModel'
import { CommonSpan, TextHelp } from '../Text'
import { BetweenFlex } from '../Flex'
import FillImg from '../Img'
import Button from '../Button'
import { navigate } from '@reach/router'
const Img = {
  check: require('../../assets/img/user/right.png')
}
const Layout = styled.div`
  width: 90%;
`
const ContentsLayout = styled.div`
  width: 90%;
  margin-bottom: 20px;
`
const ImgBox = styled.div`
  width: 38px;
  height: 38px;
  margin: 10px auto;
`
const ButtonList = styled(BetweenFlex)`
  width: 100%;
  height: 36px;
  margin-top: 25px;
`
const ButtonBox = styled.div`
  width: 45%;
  height: 36px;
`
const Contents = ({ changeModel }) => (
  <ContentsLayout>
    <ImgBox>
      <FillImg src={Img.check} />
    </ImgBox>
    <TextHelp textAlign="center">
      <CommonSpan>恭喜您!实名认证成功！</CommonSpan>
    </TextHelp>
    <TextHelp textAlign="center">
      <CommonSpan active>您还没绑定银行卡，是否马上前往绑定？</CommonSpan>
    </TextHelp>
    <ButtonList>
      <ButtonBox>
        <Button variant="secondary" onClick={() => changeModel('')}>
          取消
        </Button>
      </ButtonBox>
      <ButtonBox>
        <Button variant="primary" onClick={() => navigate('/user/addcard')}>
          去绑定银行卡
        </Button>
      </ButtonBox>
    </ButtonList>
  </ContentsLayout>
)

const IndentConfirm = ({ changeModel }) => (
  <Layout>
    <MessageModel
      changeModel={changeModel}
      mask={true}
      title="提示"
      Contents={Contents}
      confirm={'确定'}
      buttonShow={false}
      hideMaskClick={() => changeModel('')}
      handCancel={() => changeModel('')}
      style={{ width: '90%', height: 'auto' }}
    />
  </Layout>
)

export default IndentConfirm
