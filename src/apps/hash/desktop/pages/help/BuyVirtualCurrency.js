import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Header } from '../../components/Header'
import CenterFlex, { StartFlex, BetweenFlex } from '../../components/Flex'
import FillImg from '../../components/Img'
import { CommonSpan } from '../../components/Text'
import { exchangeWalltData } from 'data/home'

const IMAGES = {
  okx: require('../../assets/img/home/okx.png'),
  huobi: require('../../assets/img/home/huobi.png'),
  bian: require('../../assets/img/home/bian.png'),
  zmkm: require('../../assets/img/home/zmkm.jpg'),
  zb: require('../../assets/img/home/zb.png'),
  coincola: require('../../assets/img/home/coincola.png')
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 10px 50px;
  overflow: hidden;
  background: #fff;
`

const STwoBuy = () => {
  const { t } = useTranslation()
  return (
    <CenterFlex flexDirection="column">
      <BetweenFlex height="40px" mt="10px">
        <CommonSpan fontSize="14px" color="#333" width="34%" textAlign="center">
          {t('推荐交易所')}
        </CommonSpan>
        <CommonSpan fontSize="14px" color="#333" width="33%" textAlign="center">
          {t('官网下载')}
        </CommonSpan>
        <CommonSpan fontSize="14px" color="#333" width="33%" textAlign="center">
          {t('教程')}
        </CommonSpan>
      </BetweenFlex>
      {exchangeWalltData.map((s, i) => (
        <BetweenFlex height="40px" mt="10px" key={i}>
          <StartFlex width="34%">
            <FillImg
              src={IMAGES[s.img]}
              width="30px"
              height="30px"
              ml="20px"
              style={{ borderRadius: '6px' }}
            />
            <CommonSpan fontSize="12px" color="#333" ml="5px">
              {t(s.name)}
            </CommonSpan>
          </StartFlex>
          <CenterFlex
            fontSize="12px"
            color="white"
            bg="active"
            width="100px"
            height="40px"
            textAlign="center"
            borderRadius="8px"
            style={{
              boxShadow: '3px 5px 4px rgb(64 128 255 / 35%)'
            }}
            onClick={() => {
              window._open(s.download, '_blank')
            }}
          >
            {t('直达下载')}
          </CenterFlex>

          <CenterFlex
            fontSize="12px"
            color="active"
            width="33%"
            textAlign="center"
          >
            <CenterFlex
              width="100px"
              height="40px"
              fontSize="12px"
              color="active"
              borderRadius="8px"
              border="1px solid #91b6ff"
              onClick={() => {
                window._open(s.tutorialLink, '_blank')
              }}
            >
              {t('查看教程')}
            </CenterFlex>
          </CenterFlex>
        </BetweenFlex>
      ))}
      <BetweenFlex height="40px" mt="10px">
        <CenterFlex
          fontSize="12px"
          color="white"
          bg="active"
          width=""
          height="40px"
          textAlign="center"
          borderRadius="8px"
          style={{
            width: 'calc(50% + 33px)',
            boxShadow: '3px 5px 4px rgb(64 128 255 / 35%)',
            marginLeft: '20px'
          }}
          onClick={() => {
            window._open('https://usu92.com/', '_blank')
          }}
        >
          {t('顺丰VPN')}
        </CenterFlex>

        <CenterFlex
          fontSize="12px"
          color="active"
          width="33%"
          textAlign="center"
        >
          <CenterFlex
            width="100px"
            height="40px"
            fontSize="12px"
            color="active"
            borderRadius="8px"
            border="1px solid #91b6ff"
            onClick={() => {
              window._open('/help/wallet_tutorial?type=sfvpn', '_blank')
            }}
          >
            {t('查看教程')}
          </CenterFlex>
        </CenterFlex>
      </BetweenFlex>
    </CenterFlex>
  )
}

const BuyVirtualCurrency = props => {
  const { t } = useTranslation()
  return (
    <Layout>
      <Header title={t('如何购买虚拟币')} />
      <StartFlex fontSize="14px" color="#333" lineHeight="20px" mt="1">
        {t(
          '如果您未持有虚拟货币（USDT/TRX），请到以下任一交易所进行购买虚拟币'
        )}
      </StartFlex>
      <StartFlex fontSize="12px" color="#EC808D" lineHeight="20px" mt="1">
        {t('注：若无法打开或下载，请下载顺丰VPN打开或下载。')}
      </StartFlex>
      <STwoBuy />
    </Layout>
  )
}

export default BuyVirtualCurrency
