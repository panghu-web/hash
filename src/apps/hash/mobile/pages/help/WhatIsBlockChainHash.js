import React from 'react'
import styled from 'styled-components'
import { Header } from '../../components/Header'
import { useTranslation } from 'react-i18next'
import { CommonSpan } from '../../components/Text'
import CenterFlex, { StartFlex, BetweenFlex } from '../../components/Flex'
import FillImg from '../../components/Img'

const IMAGES = {
  step1: require('../../assets/img/help/whatIsBlockChainHash/step1.png'),
  step2: require('../../assets/img/help/whatIsBlockChainHash/step2.png'),
  step3: require('../../assets/img/help/whatIsBlockChainHash/step3.png'),
  step4: require('../../assets/img/help/whatIsBlockChainHash/step4.png')
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 60px 10px 60px;
  overflow: hidden;
  background: #fff;
`

const Wrap = ({ children }) => {
  return <StartFlex mb="16px">{children}</StartFlex>
}

const Step = ({ src }) => {
  return (
    <Wrap>
      <FillImg src={src}></FillImg>
    </Wrap>
  )
}

const Title = ({ children }) => {
  return (
    <Wrap>
      <div style={{ width: '100%' }}>
        <CommonSpan color="active" fontSize="16px" fontWeight="500">
          {children}
        </CommonSpan>
      </div>
    </Wrap>
  )
}

const Content = ({ children }) => {
  return (
    <Wrap>
      <CommonSpan color="#333" fontSize="12px">
        {children}
      </CommonSpan>
    </Wrap>
  )
}

const WalletTutorial = props => {
  const { t } = useTranslation()
  return (
    <Layout>
      <Header title={t('区块哈希值 (Block Hash)')} />
      <Title>{t('区块链哈希是什么？')}</Title>
      <Content>
        {t(
          '区块哈希就是对区块头进行哈希计算，得出某个区块的哈希值，用这个哈希值可以唯一确定某一个区块，相当于给区块设定了一个身份证号。而区块与区块之间就是通过这个身份证号进行串联，从而形成了一个区块链的结构。这样的结构也是区块链数据难以篡改的技术基础之一。'
        )}
      </Content>
      <Title>
        <BetweenFlex>
          {t('如何查询哈希值')}
          <CenterFlex
            width="36%"
            height="30px"
            borderRadius="6px"
            fontSize="12px"
            color="active"
            bg="#f3f7ff"
            mt="10px"
            onClick={() => {
              window._open('https://tronscan.io/#/', '_blank')
            }}
          >
            {t('进入tronscan.io')}
          </CenterFlex>
        </BetweenFlex>
      </Title>
      <Content>
        {t('1、手机访问波场官方区块链浏览器')}"https://tronscan.io",
        {t('在搜索框输入您的钱包地址。')}
      </Content>
      <Step src={IMAGES['step1']}></Step>
      <Content>{t('2、下图搜索结果中，红框内的就是您的地址')}</Content>
      <Step src={IMAGES['step2']}></Step>
      <Content>
        {t(
          '3、向上滑动页面，即可看到“交易记录”，随意点击任意一条交易记录中的“区块数值”，即可查看交易'
        )}
      </Content>
      <Step src={IMAGES['step3']}></Step>
      <Content>{t('4、在下图区块详情中，红框内就是区块哈希值')}</Content>
      <Step src={IMAGES['step4']}></Step>
    </Layout>
  )
}

export default WalletTutorial
