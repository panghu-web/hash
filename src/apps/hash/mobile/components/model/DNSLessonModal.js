import React from 'react'
import styled from 'styled-components'
import { Modal } from 'antd-mobile'
import { BetweenFlex } from '../Flex'
import { CommonSpan } from '../Text'
import { AutoImg } from '../Img'
import { browser } from 'utils'
const IMAGES = {
  cancel: require('../../assets/img/home/cancel.png'),
  ios_dns_1: require('../../assets/img/register/ios_dns_1.png'),
  ios_dns_2: require('../../assets/img/register/ios_dns_2.png'),
  ios_dns_3: require('../../assets/img/register/ios_dns_3.png'),
  ios_dns_4: require('../../assets/img/register/ios_dns_4.png'),
  ios_dns_5: require('../../assets/img/register/ios_dns_5.png'),
  ios_dns_6: require('../../assets/img/register/ios_dns_6.png'),
  android_dns_1: require('../../assets/img/register/android_dns_1.png'),
  android_dns_2: require('../../assets/img/register/android_dns_2.png'),
  android_dns_3: require('../../assets/img/register/android_dns_3.png'),
  android_dns_4: require('../../assets/img/register/android_dns_4.png'),
  android_dns_5: require('../../assets/img/register/android_dns_5.png'),
  android_dns_6: require('../../assets/img/register/android_dns_6.png')
}
const ContentsLayout = styled(Modal)`
  .am-modal-content {
    background-color: transparent;
  }
  .am-modal-body {
    background-color: ${p => p.theme.colors.secondBg};
    border-top-left-radius: 20px;
    border-top-right-radius: 20px;
  }
`
const ModalClose = styled.div`
  width: 14px;
  height: 14px;
  img {
    width: 100%;
    height: 100%;
  }
`
const ModalContainer = styled.div`
  padding: 0 20px 20px;
  height: 70vh;
  overflow-y: auto;
`
export default ({ visible, onClose }) => {
  const platform = browser.versions.ios ? 'ios' : 'android'
  return (
    <ContentsLayout
      popup
      visible={visible}
      animationType="slide-up"
      onClose={onClose}
    >
      <BetweenFlex px={3} py={2} mb={1}>
        <CommonSpan active fontSize="2">
          更改DNS教程
        </CommonSpan>
        <ModalClose onClick={onClose}>
          <img src={IMAGES.cancel} alt="" />
        </ModalClose>
      </BetweenFlex>
      <ModalContainer>
        <AutoImg src={IMAGES[`${platform}_dns_1`]} />
        <AutoImg src={IMAGES[`${platform}_dns_2`]} />
        <AutoImg src={IMAGES[`${platform}_dns_3`]} />
        <AutoImg src={IMAGES[`${platform}_dns_4`]} />
        <AutoImg src={IMAGES[`${platform}_dns_5`]} />
        <AutoImg src={IMAGES[`${platform}_dns_6`]} />
      </ModalContainer>
    </ContentsLayout>
  )
}
