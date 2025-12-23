/**
 * 重置成功显示
 */

import React from 'react'
import styled from 'styled-components'
import MessageModel from './MessageModel'
import { CommonSpan, TextHelp } from '../Text'
import useStartBehavior from 'hooks/useStartBehavior'

const Layout = styled.div`
  width: 90%;
`
const ContentsLayout = styled.div`
  width: 90%;
`
const Contents = () => (
  <ContentsLayout>
    <TextHelp textAlign="center">
      <CommonSpan>恭喜您!</CommonSpan>
    </TextHelp>
    <TextHelp textAlign="center">
      <CommonSpan active>密码重设成功</CommonSpan>
    </TextHelp>
  </ContentsLayout>
)

const ResetPassword = ({ mask, hideMaskClick, hideClick }) => {
  const { startLogin } = useStartBehavior()
  return (
    <Layout>
      <MessageModel
        mask={mask}
        title="提示"
        Contents={Contents}
        confirm={'返回'}
        hideMaskClick={() => hideMaskClick()}
        hideClick={() => hideClick()}
        confirmHandClick={() => startLogin()}
        style={{ width: '90%', height: 'auto' }}
      />
    </Layout>
  )
}

export default ResetPassword
