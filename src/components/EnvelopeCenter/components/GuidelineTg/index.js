import React from 'react'
import { Toast } from 'antd-mobile'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Header } from 'components/Header'
import {
  Flex,
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Text,
  Img
} from 'components/El'
import { copyTextToClipboard } from 'utils'

const Container = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 15px 60px;
  overflow: hidden;
  background: rgba(243, 247, 255, 1);
`
const Title = styled(Flex)`
  align-items: center;
  height: auto;
  padding: 7px 0;
  color: #575e71;
  font-size: 14px;
  counter-increment: increment;
  &::before {
    content: counter(increment);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    margin-right: 10px;
    border-radius: 9px;
    background-color: #e1f1ff;
    font-size: 12px;
    color: #4080ff;
  }
`
const guideImg = require('assets/envelope/guide.jpg')
const guideImg1 = require('assets/envelope/guide1.jpg')
const guideImg2 = require('assets/envelope/guide2.jpg')
const guideImg3 = require('assets/envelope/guide3.jpg')
const guideImg4 = require('assets/envelope/guide4.jpg')
const guideImg5 = require('assets/envelope/guide5.jpg')
const guideImg6 = require('assets/envelope/guide6.jpg')

const GuidelineTg = () => {
  const { t } = useTranslation()
  const { data, confData } = useSelector(state => state.envelope)

  const toShare = () => {
    // Telegram分享链接
    // let shareUrl = `https://telegram.me/share/url?url=${encodeURIComponent(
    //   '快来领取Telegram红包！'
    // )}`
    // if (data.group) {
    //   shareUrl = data.group
    // }
    copyTextToClipboard(
      `@${confData.red_packet_bot_name} ${data.red_packet_no}:点击上方红包图标即可发送红包`
    )
    Toast.success(
      <Text color="#fff" fontSize="12px">
        已为您复制钱包代码：
        <Text color="#ef9d23" fontSize="12px">
          @{confData.red_packet_bot_name} {data.red_packet_no}
        </Text>
        ，打开Telegram-选择好友或群聊粘贴红包代码-点击红包图片即可发送红包。
      </Text>,
      4
    )
  }
  return (
    <Container>
      <Header
        title={t('分享到Telegram')}
        bgc={'white'}
        textColor={'#333'}
        serverColor={'#4080FF'}
      />
      <CenterFlex
        flexDirection="column"
        height="auto"
        my="10px"
        borderRadius="8px"
        overflow="hidden"
        style={{
          boxShadow: '0 0 10px 1px #eaf0ff'
        }}
      >
        <Img src={guideImg} height="80px" />
        <BetweenFlex height="auto" padding="4px" bg="#fff">
          <Flex height="auto" flexDirection="column" ml="6px">
            <Text color="active" fontSize="12px" lineHeight="18px">
              @{confData.red_packet_bot_name}
            </Text>
            <Text color="#575e71" fontSize="12px" lineHeight="18px">
              {data.red_packet_no}
            </Text>
          </Flex>
          <CenterFlex
            width="84px"
            height="26px"
            bg="active"
            borderRadius="4px"
            onClick={toShare}
          >
            <Img
              src={require('assets/agent/share.png')}
              width="14px"
              height="auto"
            />
            <Text color="#fff" fontSize="14px" ml="6px">
              分享
            </Text>
          </CenterFlex>
        </BetweenFlex>
      </CenterFlex>

      <BetweenFlex mt="13px">
        <StartFlex
          pl="6px"
          borderLeft="3px solid #4080ff"
          height="14px"
          fontSize="14px"
          color="#575e71"
          fontWeight="600"
        >
          {t('发送教程')}
        </StartFlex>
      </BetweenFlex>

      <CenterFlex
        flexDirection="column"
        height="auto"
        my="10px"
        px="49.5px"
        py="8px"
        bg="#fff"
        borderRadius="8px"
        overflow="hidden"
        style={{
          boxShadow: '0 0 10px 1px #eaf0ff'
        }}
      >
        <Title>点击分享红包代码</Title>
        <Img src={guideImg1} width="100%" my="8px" />
        <Title>打开Telegram</Title>
        <Img src={guideImg2} width="72px" height="72px" my="8px" />
        <Title>选择您要发送的好友或群聊</Title>
        <Img src={guideImg3} width="100%" my="8px" />
        <Title>粘贴红包代码到输入框</Title>
        <Img src={guideImg4} width="100%" my="8px" />
        <Title>点击图片发送红包</Title>
        <Img src={guideImg5} width="100%" my="8px" />
        <Title>红包发送成功</Title>
        <Img src={guideImg6} width="100%" my="8px" />
      </CenterFlex>
    </Container>
  )
}

export default GuidelineTg
