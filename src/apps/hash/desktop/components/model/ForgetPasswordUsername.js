import React, { useState } from 'react'

import styled from 'styled-components'

import { Modal, Tabs } from 'antd-mobile'
import { BetweenFlex } from '../Flex'
import { CommonSpan } from '../Text'
import CheckEmail from '../../pages/getBackPassword/CheckEmail'
import CheckCode from '../../pages/getBackPassword/CheckCode'
import CheckBank from '../../pages/getBackPassword/CheckBank'
const IMAGES = {
  cancel: require('../../assets/img/home/cancel.png')
}
const ModalContainer = styled.div`
  padding: 0 20px;
  text-align: left;
`
const ModalClose = styled.div`
  width: 14px;
  height: 14px;
  img {
    width: 100%;
    height: 100%;
  }
`
const forgetTabs = [
  { title: '邮箱找回', sub: 'email' },
  { title: '手机找回', sub: 'code' },
  { title: '银行卡找回', sub: 'bank' }
]
const ForgetPasswordModal = styled(Modal)`
  .am-modal-content {
    background-color: transparent;
  }
  .am-modal-body {
    background-color: rgba(21, 22, 26, 0.6);
    //backdrop-filter: saturate(180%) blur(20px);
    border-top-left-radius: 20px;
    border-top-right-radius: 20px;
  }
  .am-tabs-default-bar-top .am-tabs-default-bar-tab::after {
    background-color: rgb(64, 65, 74) !important;
  }
`
const ForgetPasswordUsername = ({ visible, onClose }) => {
  const [forgetTab, setForgetTab] = useState(0)
  return (
    <ForgetPasswordModal
      popup
      visible={visible}
      animationType="slide-up"
      onClose={onClose}
    >
      <BetweenFlex px={3} py={2} mb={3}>
        <CommonSpan active fontSize="2">
          找回密码
        </CommonSpan>
        <ModalClose onClick={onClose}>
          <img src={IMAGES.cancel} alt="" />
        </ModalClose>
      </BetweenFlex>
      <ModalContainer>
        <Tabs
          tabs={forgetTabs}
          page={forgetTab}
          onTabClick={(tab, index) => {
            setForgetTab(index)
          }}
          tabBarBackgroundColor="transparent"
          tabBarActiveTextColor="#D9C795"
          tabBarUnderlineStyle={{
            borderColor: '#D9C795',
            borderWidth: '2px'
          }}
          tabBarInactiveTextColor="#8E8E99"
        >
          <CheckEmail />
          <CheckCode />
          <CheckBank />
        </Tabs>
      </ModalContainer>
    </ForgetPasswordModal>
  )
}
export default ForgetPasswordUsername
