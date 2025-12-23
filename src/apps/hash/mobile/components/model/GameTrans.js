/**
 * 游戏转帐弹窗
 */

import React from 'react'
import styled from 'styled-components'
import MessageModel from './MessageModel'
import { CommonSpan, TextHelp } from '../Text'
import Button from '../Button'
import CenterFlex from '../Flex'

const Layout = styled.div`
  width: 90%;
`
const ContentsLayout = styled.div`
  width: 90%;
`
const ButtBox = styled(CenterFlex)`
  height: 40px;
  width: 60%;
  margin: 10px auto;
`

const Contents = ({ handConfirm, handCancel }) => (
  <ContentsLayout>
    <TextHelp textAlign="center">
      <CommonSpan color="#e4e4e4">
        启用该选项后默认将所有中心钱包资金转入对应游戏平台，可在
      </CommonSpan>
      <CommonSpan active>(个人中心-我的资料-系统设置)</CommonSpan>
      <CommonSpan color="#e4e4e4">里面重新开启转账窗口功能。</CommonSpan>
    </TextHelp>
    <ButtBox>
      <Button
        variant="primary"
        style={{ border: 'none' }}
        onClick={() => handConfirm()}
      >
        确定
      </Button>
    </ButtBox>
    <ButtBox>
      <Button variant="gray" onClick={() => handCancel()}>
        取消
      </Button>
    </ButtBox>
  </ContentsLayout>
)

const GameTrans = ({ mask, hideMaskClick, handConfirm }) => (
  <Layout>
    <MessageModel
      mask={mask}
      title="提示"
      buttonShow={false}
      Contents={Contents}
      hideMaskClick={() => hideMaskClick()}
      hideClick={() => hideMaskClick()}
      handConfirm={() => handConfirm()}
      handCancel={() => hideMaskClick()}
      style={{ width: '90%', height: 'auto' }}
    />
  </Layout>
)

export default GameTrans
