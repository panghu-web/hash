/**
 * 绑卡成功显示
 */

import React from 'react'
import styled from 'styled-components'
import MessageModel from './MessageModel'
import { CommonSpan, TextHelp } from '../Text'
import { formatDateTime } from 'utils/timezone'

const Layout = styled.div`
  width: 90%;
  position: fixed;
  z-index: 2;
`
const ContentsLayout = styled.div`
  width: 90%;
`

const Contents = ({ noticeContent }) => (
  <ContentsLayout>
    {/* <TextHelp fontSize="16px" lineHeight="30px">
      <CommonSpan>{noticeContent.title}</CommonSpan>
    </TextHelp> */}
    <div
      style={{
        maxHeight: '60vh',
        overflowY: 'auto'
      }}
      dangerouslySetInnerHTML={{ __html: noticeContent.content }}
    />
    <TextHelp textAlign="right">
      <CommonSpan fontSize="12px">
        {formatDateTime(noticeContent.created)}
      </CommonSpan>
    </TextHelp>
  </ContentsLayout>
)

const NoticeModel = ({ model, noticeContent, changeModel }) => {
  return (
    <Layout>
      <MessageModel
        mask={model}
        title="消息"
        buttonShow={false}
        Contents={Contents}
        hideMaskClick={() => changeModel(false)}
        hideClick={() => changeModel(false)}
        style={{ width: '90%', height: 'auto' }}
        noticeContent={noticeContent}
      />
    </Layout>
  )
}

export default NoticeModel
