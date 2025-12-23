import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import Header from '../../components/desktop/Header'
import { ColumnFlex, Img as BaseImg, StartFlex, Text } from 'components/El'
import IconFont2 from 'components/IconFont2'
const IMAGES = {
  banner: require('../../assets/img/anti_hijacking_tutorial/banner.jpg'),
  text1: require('../../assets/img/anti_hijacking_tutorial/text1.png'),
  text2: require('../../assets/img/anti_hijacking_tutorial/text2.png'),
  1: require('../../assets/img/anti_hijacking_tutorial/1.png'),
  2: require('../../assets/img/anti_hijacking_tutorial/2.png'),
  3: require('../../assets/img/anti_hijacking_tutorial/3.png'),
  4: require('../../assets/img/anti_hijacking_tutorial/4.png'),
  5: require('../../assets/img/anti_hijacking_tutorial/5.png'),
  a1: require('../../assets/img/anti_hijacking_tutorial/a1.jpg'),
  a2: require('../../assets/img/anti_hijacking_tutorial/a2.jpg'),
  a3: require('../../assets/img/anti_hijacking_tutorial/a3.jpg'),
  a4: require('../../assets/img/anti_hijacking_tutorial/a4.jpg'),
  a5: require('../../assets/img/anti_hijacking_tutorial/a5.jpg'),
  a6: require('../../assets/img/anti_hijacking_tutorial/a6.jpg')
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  background: #fff;
  background-size: 100% 100%;
  padding-top: 80px;
`

const BlackText = styled(Text)`
  color: #333333;
  font-size: 20px;
`
const OrangeText = styled(Text)`
  color: #ff6000;
  font-size: 20px;
  margin: 0 5px;
`
const BlueTitle = styled(Text)`
  color: #3480f8;
  font-size: 30px;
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

const BackTop = ({ visibilityHeight = 200 }) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      setVisible(scrollTop > visibilityHeight) // 控制可见性
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [visibilityHeight])

  if (!visible) return null // 未到达指定高度时不渲染组件

  return (
    <ColumnFlex
      bg="#b3cafc"
      width="auto"
      height="auto"
      padding="10px"
      style={{
        cursor: 'pointer',
        position: 'fixed',
        right: 0,
        bottom: '200px'
      }}
      onClick={() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
    >
      <IconFont2 className="chevron_down_double_fill" size={40} />
      <Text color="#fff">返回顶部</Text>
    </ColumnFlex>
  )
}
export default () => {
  return (
    <Layout>
      <Header />
      <Img src={IMAGES.banner} height="auto" />
      <BackTop visibilityHeight={300} />
      <StartFlex
        alignItems="start"
        maxWidth="1500px"
        width="auto"
        flexDirection="column"
        margin="0 auto"
        padding="0 20px"
      >
        <Img src={IMAGES.text1} width="auto" />
        <BlackText>1. 请不要轻易连接陌生网络。</BlackText>
        <BlackText>
          2.
          可以通过手动指定DNS（DNS用于将域名正确转换为您想访问的网站的作用），修改后你的网络应用将更加稳定，安全。
        </BlackText>
        <Img src={IMAGES.text2} width="auto" />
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
              <BlueTitle>进入网络和和共享中心</BlueTitle>
              <BlackText>
                点击桌面左下角的<OrangeText>[开始]</OrangeText>按钮，打开
                <OrangeText>[控制面板]</OrangeText>，查看方式为类别，点击{' '}
                <OrangeText>[网络和Internet]</OrangeText>，再进入
                <OrangeText>[网络和共享中心]</OrangeText>。
              </BlackText>
              <Img src={IMAGES.a1} width="auto" />
              <Img src={IMAGES.a2} width="auto" />
            </ColumnFlex>
          </StepContainer>
          {/* 2 */}
          <StepContainer>
            <OrderImg src={IMAGES['2']} />

            <ColumnFlex alignItems="start" marginLeft="10px">
              <BlueTitle>进入适配器设置</BlueTitle>
              <BlackText>
                点击左侧<OrangeText>[更改适配器设置]</OrangeText>。
              </BlackText>
              <Img src={IMAGES.a3} width="auto" />
            </ColumnFlex>
          </StepContainer>
          {/* 3 */}
          <StepContainer>
            <OrderImg src={IMAGES['3']} />

            <ColumnFlex alignItems="start" marginLeft="10px">
              <BlueTitle>进入本地连接属性</BlueTitle>
              <BlackText>
                <OrangeText>[右键点击]</OrangeText>
                当前活动的网络连接，点弹出菜单中的
                <OrangeText>[属性]</OrangeText>。(注意:使用鼠标右键单击本地连接)
              </BlackText>
              <Img src={IMAGES.a4} width="auto" />
            </ColumnFlex>
          </StepContainer>
          {/* 4 */}
          <StepContainer>
            <OrderImg src={IMAGES['4']} />

            <ColumnFlex alignItems="start" marginLeft="10px">
              <BlueTitle>进入DNS设置</BlueTitle>
              <BlackText>
                选择<OrangeText>[Internet 协议版本 4 (TCP/IPv4)]</OrangeText>
                ，再点击<OrangeText>[属性]</OrangeText>。
              </BlackText>
              <Img src={IMAGES.a5} width="auto" />
            </ColumnFlex>
          </StepContainer>
          {/* 5 */}
          <StepContainer>
            <OrderImg src={IMAGES['5']} />

            <ColumnFlex alignItems="start" marginLeft="10px">
              <BlueTitle>更改本地DNS</BlueTitle>
              <BlackText>
                选择<OrangeText>[使用下面的DNS服务器地址]</OrangeText>，输入
                <OrangeText>[首选 DNS服务器为 8.8.8.8 ]</OrangeText>和
                <OrangeText>[备用DNS服务器为8.8.4.4]</OrangeText>，然后点击
                <OrangeText>[确定]</OrangeText>。
              </BlackText>
              <Img src={IMAGES.a6} width="auto" />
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
    </Layout>
  )
}
