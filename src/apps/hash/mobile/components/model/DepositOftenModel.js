/**
 * 绑卡成功显示
 */

import React from 'react'
import styled from 'styled-components'
import MessageModel from './MessageModel'
import { CommonSpan, TextHelp } from '../Text'
import FillImg from '../Img'
import { AroundFlex } from '../Flex'
import Button from '../Button'
import withServer from 'hoc/withServer'

const Img = {
  check: require('../../assets/img/user/oops.png')
}
const Layout = styled.div`
  width: 90%;
`
const ContentsLayout = styled.div`
  width: 90%;
  margin: 0 auto;
  padding-bottom: 20px;
`
const ImgBox = styled.div`
  width: 50px;
  height: 50px;
  margin: 10px auto;
`
const Box = styled(AroundFlex)`
  width: 100%;
  height: 35px;
`
const Service = styled.div`
  width: 45%;
`

const ServerButton = () => (
  <Button variant="secondary" onClick={() => {}}>
    联系客服
  </Button>
)

const ToServer = withServer(ServerButton)

const Contents = ({ continueDeposit }) => {
  return (
    <ContentsLayout>
      <ImgBox>
        <FillImg src={Img.check} />
      </ImgBox>
      <TextHelp>
        <CommonSpan>
          您已经连续多次付款失败，请联系专业客服获取付款帮助
        </CommonSpan>
      </TextHelp>
      <Box>
        <ToServer style={{ width: '45%' }} />
        <Service>
          <Button
            variant="primary"
            onClick={() => {
              continueDeposit()
            }}
          >
            继续存款
          </Button>
        </Service>
      </Box>
    </ContentsLayout>
  )
}

const DepositOftenModel = ({ mask, hideMaskClick }) => {
  return (
    <Layout>
      <MessageModel
        mask={mask}
        title="提示"
        Contents={Contents}
        buttonShow={false}
        hideMaskClick={() => hideMaskClick()}
        hideClick={() => hideMaskClick()}
        continueDeposit={() => hideMaskClick()}
        style={{ width: '90%', height: 'auto' }}
      />
    </Layout>
  )
}

export default DepositOftenModel
