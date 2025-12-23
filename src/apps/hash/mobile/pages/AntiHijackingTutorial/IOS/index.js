import { ColumnFlex, Img as BaseImg, StartFlex, Text } from 'components/El'
import React from 'react'
import styled from 'styled-components'

const BlackText = styled(Text)`
  color: #333333;
  font-size: 16px;
  margin: 5px 0;
`
const BlueText = styled(Text)`
  color: #3480f8;
  font-size: 16px;
  margin: 0 5px;
`
const BlackTitle = styled(Text)`
  color: #333333;
  font-size: 16px;
`
const Img = styled(BaseImg)`
  margin: 10px 0;
`
const OrderImg = styled(BaseImg)`
  position: absolute;
  width: 43px;
  height: 43px;
  left: -20px;
`
const StepContainer = styled(StartFlex)`
  align-items: start;
  border-left: dashed 1px #3480f8;
  padding-left: 30px;
  position: relative;
`

const IMAGES = {
  text1: require('../../../assets/img/anti_hijacking_tutorial/text1.png'),
  text2: require('../../../assets/img/anti_hijacking_tutorial/Ios/text2.png'),
  1: require('../../../assets/img/anti_hijacking_tutorial/1.png'),
  2: require('../../../assets/img/anti_hijacking_tutorial/2.png'),
  3: require('../../../assets/img/anti_hijacking_tutorial/3.png'),
  4: require('../../../assets/img/anti_hijacking_tutorial/4.png'),
  5: require('../../../assets/img/anti_hijacking_tutorial/5.png'),
  6: require('../../../assets/img/anti_hijacking_tutorial/6.png'),
  a1: require('../../../assets/img/anti_hijacking_tutorial/Ios/a1.png'),
  a2: require('../../../assets/img/anti_hijacking_tutorial/Ios/a2.png'),
  a3: require('../../../assets/img/anti_hijacking_tutorial/Ios/a3.png'),
  a4: require('../../../assets/img/anti_hijacking_tutorial/Ios/a4.png'),
  a5: require('../../../assets/img/anti_hijacking_tutorial/Ios/a5.png'),
  a6: require('../../../assets/img/anti_hijacking_tutorial/Ios/a6.png')
}
export default () => {
  return (
    <StartFlex
      alignItems="start"
      width="auto"
      flexDirection="column"
      margin="0 auto"
      padding="10px 10px 30px 10px"
    >
      <Img
        src={IMAGES.text1}
        width="auto"
        height="30px"
        style={{ width: 'auto' }}
      />
      <BlackText>1. 请不要轻易连接陌生网络。</BlackText>
      <BlackText>
        2.
        可以通过手动指定DNS（DNS用于将域名正确转换为您想访问的网站的作用），修改后你的网络应用将更加稳定，安全。
      </BlackText>
      <Img src={IMAGES.text2} width="auto" height="30px" />
      <ColumnFlex
        padding="10px"
        style={{
          position: 'relative'
        }}
      >
        {/* 1 */}
        <StepContainer>
          <OrderImg src={IMAGES['1']} />
          <ColumnFlex alignItems="start" marginLeft="10px">
            <BlackTitle>
              点击 <BlueText>[设置] </BlueText>
            </BlackTitle>
            <Img src={IMAGES.a1} width="100%" />
          </ColumnFlex>
        </StepContainer>
        {/* 2 */}
        <StepContainer>
          <OrderImg src={IMAGES['2']} />
          <ColumnFlex alignItems="start" marginLeft="10px">
            <BlackTitle>
              点击 <BlueText>[WIFI] </BlueText>
            </BlackTitle>
            <Img src={IMAGES.a2} width="100%" />
          </ColumnFlex>
        </StepContainer>
        {/* 3 */}
        <StepContainer>
          <OrderImg src={IMAGES['3']} />

          <ColumnFlex alignItems="start" marginLeft="10px">
            <BlackTitle>点击已链接的WiFi</BlackTitle>

            <Img src={IMAGES.a3} width="100%" />
          </ColumnFlex>
        </StepContainer>
        {/* 4 */}
        <StepContainer>
          <OrderImg src={IMAGES['4']} />

          <ColumnFlex alignItems="start" marginLeft="10px">
            <BlackTitle>
              点击 <BlueText>【配置DNS】</BlueText>
            </BlackTitle>

            <Img src={IMAGES.a4} width="100%" />
          </ColumnFlex>
        </StepContainer>
        {/* 5 */}
        <StepContainer>
          <OrderImg src={IMAGES['5']} />

          <ColumnFlex alignItems="start" marginLeft="10px">
            <BlackTitle>
              选择 <BlueText>【手动】</BlueText>，然后点击{' '}
              <BlueText>【添加服务器】</BlueText>
            </BlackTitle>

            <Img src={IMAGES.a5} width="100%" />
          </ColumnFlex>
        </StepContainer>
        {/* 6 */}
        <StepContainer
          style={{
            border: 'none'
          }}
        >
          <OrderImg src={IMAGES['6']} />

          <ColumnFlex alignItems="start" marginLeft="10px">
            <BlackTitle>分别将【DNS1，DNS2】修改DNS地址即可</BlackTitle>
            <StartFlex>
              <Text color="#3480f8">首选DNS：8.8.8.8</Text>
            </StartFlex>
            <StartFlex>
              <Text color="#3480f8">备选DNS：168.95.1.1</Text>
            </StartFlex>
            <Img src={IMAGES.a6} width="100%" />
          </ColumnFlex>
        </StepContainer>
        <StartFlex margin="20px 0">
          <Text color="#ff0000" fontSize="20px">
            注： 若完成手动修复本地DNS后仍无法解决问题，您可以参阅以下链接：
            <Text
              onClick={() => {
                window._open('https://support.microsoft.com/zh-cn/kb/972034')
              }}
              color="#3480f8"
              fontSize="20px"
              style={{
                cursor: 'pointer'
              }}
            >
              https://support.microsoft.com/zh-cn/kb/972034&gt;
            </Text>
          </Text>
        </StartFlex>
      </ColumnFlex>
    </StartFlex>
  )
}
