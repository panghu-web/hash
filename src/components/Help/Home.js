import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { Header } from 'components/Header'
import { CenterFlex, StartFlex, BetweenFlex, Text, Img } from 'components/El'
import Icon from 'components/IconFont'
import { useTranslation } from 'react-i18next'
import { walltData } from 'data/home.json'
import { navigate } from '@reach/router'

const IMAGES = {
  tokenpocket: require('assets/wallet/logo/ownbit.png'),
  bitpie: require('assets/wallet/logo/bitpie.png'),
  im: require('assets/wallet/logo/imToken.png'),
  tronlink: require('assets/wallet/logo/tronlink.png'),
  ownbit: require('assets/wallet/logo/ownbit.png'),
  trust: require('assets/wallet/logo/trust.png'),
  okx: require('assets/wallet/logo/okx.png')
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 0 0 60px;
  overflow: hidden;
  background: #f6f9fe;
`
const Title = ({ title = '' }) => {
  const { t } = useTranslation()
  return (
    <StartFlex
      color="#575e71"
      fontSize="14px"
      fontWeight="600"
      borderLeft="3px solid #4080ff"
      pl="5px"
      width="auto"
      height="14px"
    >
      {t(title)}
    </StartFlex>
  )
}
const WalletRelated = () => {
  const { t } = useTranslation()
  return (
    <>
      <BetweenFlex height="14px">
        <StartFlex width="auto">
          <Title title={t('官方推荐钱包')} />
          <Text color="#aab7cf" fontSize="12px" ml="10px" lineHeight="14px">
            {t('点击图标直达下载')}
          </Text>
        </StartFlex>
        <StartFlex
          width="auto"
          onClick={() => {
            navigate('/help/related_software_download?tab=exchange')
          }}
        >
          <Text color="active" fontSize="14px" mr="3px">
            {t('购买虚拟币')}
          </Text>
          <Icon
            className={'icon-fanhui'}
            color="active"
            style={{ fontSize: '12px', transform: 'rotate(180deg)' }}
          />
        </StartFlex>
      </BetweenFlex>
      <Text color="#24b3a2" lineHeight="18px" fontSize="11px" mt="10px">
        {t('本站仅支持所有【去中心化钱包】转账')}，
        <Text color="#ff3636" lineHeight="18px" fontSize="11px">
          {t('禁止使用【交易所】转账')}。
        </Text>
      </Text>
      <BetweenFlex flexWrap="wrap">
        {walltData.map((s, i) => (
          <BetweenFlex
            key={i}
            width="31%"
            height="102px"
            flexDirection="column"
            borderRadius="8px"
            boxShadow="0 0 12px 0 #cfdff0"
            border="1px solid #fff"
            mt="12px"
            style={{
              backgroundImage:
                'linear-gradient(to bottom, #fff, #ebf3ff, #fff 67%)'
            }}
          >
            <CenterFlex
              height="72px"
              width="100%"
              flexDirection="column"
              onClick={e => {
                e.stopPropagation()
                window._open(s.download, '_blank')
              }}
            >
              <Img src={IMAGES[s.img]} width="36px" height="auto" />
              <Text ontSize="12px" color="#575e71" mt="2px">
                {t(s.alias)}
              </Text>
            </CenterFlex>
            <BetweenFlex height="30px">
              <CenterFlex
                bg="#fff"
                color="#909fbb"
                fontSize="14px"
                borderRight="1px solid #f6f9fe"
                onClick={e => {
                  e.stopPropagation()
                  navigate(`/help/create_wallet?type=${s.type}`)
                }}
              >
                {t('教程')}
              </CenterFlex>
              <CenterFlex
                bg="#fff"
                color="active"
                fontSize="14px"
                onClick={e => {
                  e.stopPropagation()
                  window._open(s.download, '_blank')
                }}
              >
                {t('下载')}
              </CenterFlex>
            </BetweenFlex>
          </BetweenFlex>
        ))}
      </BetweenFlex>
    </>
  )
}
const GameRelated = () => {
  const { t } = useTranslation()
  return (
    <>
      <StartFlex height="14px" mt="15px" mb="15px">
        <Title title={t('游戏相关')} />
      </StartFlex>
      <BetweenFlex height="160px">
        <Img
          boxShadow="0 0 12px 0 #cfdff0"
          src={require('assets/help/home/czjc.png')}
          width="auto"
          height="100%"
          onClick={() => {
            navigate('/help/recharge')
          }}
        />
        <BetweenFlex width="32%" flexDirection="column">
          <Img
            boxShadow="0 0 12px 0 #cfdff0"
            src={require('assets/help/home/tzjc.png')}
            width="100%"
            height="auto"
            onClick={() => {
              navigate('/help/howtoBet')
            }}
          />
          <Img
            boxShadow="0 0 12px 0 #cfdff0"
            src={require('assets/help/home/cxjc.png')}
            width="100%"
            height="auto"
            onClick={() => {
              navigate('/help/winning_inquiry_tutorial?type=tronscan')
            }}
          />
        </BetweenFlex>
        <BetweenFlex width="32%" flexDirection="column">
          <Img
            boxShadow="0 0 12px 0 #cfdff0"
            src={require('assets/help/home/wfjc.png')}
            width="100%"
            height="auto"
            onClick={() => {
              navigate('/help/howtoplay')
            }}
          />
          <Img
            boxShadow="0 0 12px 0 #cfdff0"
            src={require('assets/help/home/tjdz.png')}
            width="100%"
            height="auto"
            onClick={() => {
              navigate('/help/add_address_book')
            }}
          />
        </BetweenFlex>
      </BetweenFlex>
    </>
  )
}
const TronBrowser = () => {
  const { t } = useTranslation()
  return (
    <>
      <StartFlex height="14px" mt="15px" mb="15px">
        <Title title={t('波场区块链浏览器')} />
      </StartFlex>
      <BetweenFlex height="40px">
        <CenterFlex
          width="48%"
          borderRadius="8px"
          border="1px solid  #fff"
          boxShadow="0 0 12px 0 #cfdff0"
          style={{
            background: 'linear-gradient(to bottom, #fff, #ebf3ff, #fff)'
          }}
          onClick={() => {
            window._open('https://tronscan.io/#/', '_blank')
          }}
        >
          <Img
            src={require('assets/help/home/tronscan.png')}
            width="18px"
            height="auto"
          />
          <Text color="active" fontSize="14px" margin="0 5px">
            Tronscan.io
          </Text>
          <Icon
            className={'icon-fanhui'}
            color="active"
            style={{ fontSize: '10px', transform: 'rotate(180deg)' }}
          />
        </CenterFlex>
        <CenterFlex
          width="48%"
          borderRadius="8px"
          border="1px solid  #fff"
          boxShadow="0 0 12px 0 #cfdff0"
          style={{
            background: 'linear-gradient(to bottom, #fff, #ebf3ff, #fff)'
          }}
          onClick={() => {
            window._open('https://tokenview.io/cn', '_blank')
          }}
        >
          <Img
            src={require('assets/help/home/tokenview.png')}
            width="18px"
            height="auto"
          />
          <Text color="active" fontSize="14px" margin="0 5px">
            Tokenview.io
          </Text>
          <Icon
            className={'icon-fanhui'}
            color="active"
            style={{ fontSize: '10px', transform: 'rotate(180deg)' }}
          />
        </CenterFlex>
      </BetweenFlex>
    </>
  )
}
export default props => {
  const { t } = useTranslation()
  const [isTop, setIsTop] = useState(true)
  const listener = () =>
    setIsTop(
      !(document.documentElement.scrollTop || document.body.scrollTop > 150)
    )
  useEffect(() => {
    window.addEventListener('scroll', listener)
    return () => {
      window.removeEventListener('scroll', listener)
    }
  })
  return (
    <Layout>
      <Header
        title={t('帮助教程')}
        bgc={isTop ? 'transparent' : 'white'}
        textColor={isTop ? 'white' : '#333'}
        right={<CenterFlex width="20px" />}
      />
      <CenterFlex bg="active" height="auto">
        <Img
          src={require('assets/help/home/banner.png')}
          width="100%"
          height="auto"
        />
      </CenterFlex>
      <StartFlex
        flexDirection="column"
        height="auto"
        borderRadius="10px 10px 0 0"
        padding="15px 10px"
        bg="#f6f9fe"
        mt="-12px"
        style={{ position: 'relative', zIndex: 1 }}
      >
        <WalletRelated />
        <GameRelated />
        <TronBrowser />
      </StartFlex>
    </Layout>
  )
}
