import React, { useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'
import { useSelector } from 'react-redux'
import {
  CenterFlex,
  StartFlex,
  BetweenFlex,
  Text,
  Img,
  Button
} from 'components/El'
import { Header } from 'components/Header'
import { walltData, exchangeWalltData } from 'data/home'
import * as queryString from 'query-string'
import CONFIG from 'config'
import { funDownload, isIosEquipment, getAppEnvironment } from 'utils'

const IMAGES = {
  tokenpocket: require('assets/wallet/logo/ownbit.png'),
  bitpie: require('assets/wallet/logo/bitpie.png'),
  im: require('assets/wallet/logo/imToken.png'),
  tronlink: require('assets/wallet/logo/tronlink.png'),
  ownbit: require('assets/wallet/logo/ownbit.png'),
  trust: require('assets/wallet/logo/trust.png'),
  okx: require('assets/wallet/logo/okx.png'),
  // okx: require('assets/exchange/logo/okx.png'),
  huobi: require('assets/exchange/logo/huobi.png'),
  bian: require('assets/exchange/logo/bian.png'),
  zmkm: require('assets/exchange/logo/zmkm.png'),
  zb: require('assets/exchange/logo/zb.png'),
  coincola: require('assets/exchange/logo/coincola.png'),
  telegram: require('assets/help/home/telegram.png'),
  ai: require('assets/help/home/ai.png')
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 0 60px;
  overflow: hidden;
  background: #f6f9fe;
`
const appEnvironment = getAppEnvironment()
const Official = () => {
  const {
    ai_quantified_short_links,
    pc_app_download_link,
    android_download_url,
    ai_quantifies_long_links
  } = useSelector(state => state.hash)
  const isIos = isIosEquipment()
  const data = [
    {
      title: 'AI量化工具',
      link: ai_quantified_short_links,
      isComponent: true,
      buttonText: (
        <BetweenFlex height="auto" style={{ gap: '10px' }} padding="0 10px">
          <Button
            color="#fff"
            bg="active"
            padding="0 10px"
            onClick={() => window._open(ai_quantified_short_links, '_blank')}
          >
            线路1
          </Button>
          <Button
            color="#fff"
            bg="active"
            padding="0 10px"
            onClick={() => window._open(ai_quantifies_long_links, '_blank')}
          >
            线路2
          </Button>
        </BetweenFlex>
      ),
      img: IMAGES.ai,
      handleClick: () => {
        window._open(ai_quantified_short_links, '_blank')
      }
    },
    ...(appEnvironment === 'browser' ? [{
      title: `${CONFIG?.site_name}哈希手机APP`,
      link: pc_app_download_link,
      buttonText: '点击下载',
      img: CONFIG.m_logo,
      handleClick: () => {
        isIos ? navigate('/install') : funDownload(android_download_url, 'V6')
      }
    }]:[])
  ]
  const { t } = useTranslation()
  return (
    <StartFlex
      flexDirection="column"
      padding="10px"
      height="auto"
      alignItems="flex-start"
    >
      {data.map((s, i) => {
        return (
          <BetweenFlex
            key={i}
            height="62px"
            bg="#fff"
            borderRadius="8px"
            boxShadow="0 0 12px 0 #cfdff0"
            mt="12px"
            padding="0 10px"
          >
            <StartFlex width="auto">
              <Img src={s.img} width="30px" height="auto" />
              <BetweenFlex
                flexDirection="column"
                alignItems="flex-start"
                height="auto"
                ml="8px"
              >
                <Text color="#575e71" fontSize="14px">
                  {' '}
                  {t(s.title)}
                </Text>
              </BetweenFlex>
            </StartFlex>
            <StartFlex width="auto">
              {s.isComponent ? (
                <>{s.buttonText}</>
              ) : (
                <CenterFlex
                  width="auto"
                  padding="0 15px"
                  height="30px"
                  bg="active"
                  mr="10px"
                  color="#fff"
                  fontSize="14px"
                  borderRadius="6px"
                  onClick={e => {
                    s.handleClick && s.handleClick()
                  }}
                >
                  {t(s.buttonText)}
                </CenterFlex>
              )}
            </StartFlex>
          </BetweenFlex>
        )
      })}
    </StartFlex>
  )
}
const Wallet = () => {
  const { t } = useTranslation()
  return (
    <StartFlex
      flexDirection="column"
      padding="10px"
      height="auto"
      alignItems="flex-start"
    >
      <Text fontSize="12px" color="#575e71" lineHeight="20px">
        {t(
          '手机中有以下任一钱包即可跟随教程进入游戏，如尚未下载任何钱包，可点选任一钱包官网先进入下载并注册您的数字货币钱包'
        )}
        。
      </Text>
      <Text fontSize="12px" color="#ff3636" lineHeight="20px">
        {t('注：若无法打开，请在“我的-相关下载-其他下载”下载VPN打开')}。
      </Text>
      {walltData.map((s, i) => {
        return (
          <BetweenFlex
            key={i}
            height="62px"
            bg="#fff"
            borderRadius="8px"
            boxShadow="0 0 12px 0 #cfdff0"
            mt="12px"
            padding="0 10px"
          >
            <StartFlex
              width="auto"
              onClick={e => {
                e.stopPropagation()
                window._open(s.download, '_blank')
              }}
            >
              <Img src={IMAGES[s.img]} width="30px" height="auto" />
              <BetweenFlex
                flexDirection="column"
                alignItems="flex-start"
                height="auto"
                ml="8px"
              >
                <Text color="#575e71" fontSize="14px">
                  {' '}
                  {t(s.alias)}
                </Text>
                <Text color="active" fontSize="12px" mt="4px">
                  {' '}
                  {s.showSite}
                </Text>
              </BetweenFlex>
            </StartFlex>
            <StartFlex width="auto">
              <CenterFlex
                width="60px"
                height="30px"
                bg="active"
                mr="10px"
                color="#fff"
                fontSize="14px"
                borderRadius="6px"
                onClick={e => {
                  e.stopPropagation()
                  window._open(s.download, '_blank')
                }}
              >
                {t('下载')}
              </CenterFlex>
              <CenterFlex
                width="60px"
                height="30px"
                bg="#e1f1ff"
                color="active"
                fontSize="14px"
                borderRadius="6px"
                onClick={e => {
                  e.stopPropagation()
                  navigate(`/help/create_wallet?type=${s.type}`)
                }}
              >
                {t('教程')}
              </CenterFlex>
            </StartFlex>
          </BetweenFlex>
        )
      })}
    </StartFlex>
  )
}
const Exchange = () => {
  const { t } = useTranslation()
  return (
    <StartFlex
      flexDirection="column"
      padding="10px"
      height="auto"
      alignItems="flex-start"
    >
      <Text fontSize="12px" color="#575e71" lineHeight="20px">
        {t('在任意交易所中购买USDT和TRX，然后将其转入')}
        {t(CONFIG.site_name)}
        {t('支持的数字货币钱包，即可参与游戏')}。
      </Text>
      <Text fontSize="12px" color="#ff3636" lineHeight="20px">
        {t('注：若无法打开，请在“我的-相关下载-其他下载”下载VPN打开')}。
      </Text>
      {exchangeWalltData.map((s, i) => {
        return (
          <BetweenFlex
            key={i}
            height="62px"
            bg="#fff"
            borderRadius="8px"
            boxShadow="0 0 12px 0 #cfdff0"
            mt="12px"
            padding="0 10px"
          >
            <StartFlex
              width="auto"
              onClick={e => {
                e.stopPropagation()
                window._open(s.download, '_blank')
              }}
            >
              <Img src={IMAGES[s.img]} width="30px" height="auto" />
              <BetweenFlex
                flexDirection="column"
                alignItems="flex-start"
                height="auto"
                ml="8px"
              >
                <Text color="#575e71" fontSize="14px">
                  {t(s.alias)}
                </Text>
                <Text color="active" fontSize="12px" mt="4px">
                  {s.showSite}
                </Text>
              </BetweenFlex>
            </StartFlex>
            <StartFlex width="auto">
              <CenterFlex
                width="60px"
                height="30px"
                bg="active"
                mr="10px"
                color="#fff"
                fontSize="14px"
                borderRadius="6px"
                onClick={e => {
                  e.stopPropagation()
                  window._open(s.download, '_blank')
                }}
              >
                {t('下载')}
              </CenterFlex>
              <CenterFlex
                width="60px"
                height="30px"
                bg="#e1f1ff"
                color="active"
                fontSize="14px"
                borderRadius="6px"
                onClick={e => {
                  e.stopPropagation()
                  window._open(s.tutorialLink, '_blank')
                }}
              >
                {t('教程')}
              </CenterFlex>
            </StartFlex>
          </BetweenFlex>
        )
      })}
    </StartFlex>
  )
}
const Other = () => {
  const { t } = useTranslation()
  const { bot_url } = useSelector(state => state.hash)
  return (
    <StartFlex
      flexDirection="column"
      padding="10px"
      height="auto"
      alignItems="flex-start"
    >
      <BetweenFlex
        height="62px"
        bg="#fff"
        borderRadius="8px"
        boxShadow="0 0 12px 0 #cfdff0"
        mt="12px"
        padding="0 10px"
      >
        <StartFlex
          width="auto"
          onClick={e => {
            e.stopPropagation()
            window._open('https://telegram.org/', '_blank')
          }}
        >
          <Img src={IMAGES['telegram']} width="30px" height="auto" />
          <BetweenFlex
            flexDirection="column"
            alignItems="flex-start"
            height="auto"
            ml="8px"
          >
            <Text color="#575e71" fontSize="14px">
              Telegram
            </Text>
          </BetweenFlex>
        </StartFlex>
        <StartFlex width="auto">
          <CenterFlex
            width="60px"
            height="26px"
            bg="active"
            mr="8px"
            color="#fff"
            fontSize="12px"
            borderRadius="6px"
            onClick={e => {
              e.stopPropagation()
              window._open('https://telegram.org/', '_blank')
            }}
          >
            {t('下载')}
          </CenterFlex>
          <CenterFlex
            width="60px"
            height="26px"
            bg="#e1f1ff"
            color="active"
            fontSize="12px"
            borderRadius="6px"
            mr="8px"
            onClick={e => {
              e.stopPropagation()
              window._open(bot_url, '_blank')
            }}
          >
            {t('绑定')}
          </CenterFlex>
          <CenterFlex
            width="60px"
            height="26px"
            bg="#e1f1ff"
            color="active"
            fontSize="12px"
            borderRadius="6px"
            onClick={e => {
              e.stopPropagation()
              window._open('https://t.me/v6hash/27', '_blank')
            }}
          >
            {t('投注教程')}
          </CenterFlex>
        </StartFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
const tabData = [
  {
    label: '官方下载',
    value: 'official'
  },
  {
    label: '钱包下载',
    value: 'wallet'
  },
  {
    label: '交易所下载',
    value: 'exchange'
  },
  {
    label: '其他下载',
    value: 'other'
  }
]
const MAP = {
  wallet: Wallet,
  official: Official,
  exchange: Exchange,
  other: Other
}

export default () => {
  const { t } = useTranslation()
  const initTab =
    tabData.find(
      s => s.value === queryString.parse(window.location.search)?.tab
    )?.value || 'official'
  const [tab, setTab] = useState(initTab)
  const Component = MAP[tab]
  return (
    <Layout>
      <Header title={t('相关下载')} right={<CenterFlex width="20px" />} />
      <CenterFlex bg="#fff" padding="0 10px 5px" height="auto">
        <BetweenFlex
          height="40px"
          bg="#f2f7ff"
          borderRadius="6px"
          style={{ overflow: 'hidden' }}
        >
          {tabData.map((s, i) => {
            const active = tab === s.value
            return (
              <CenterFlex
                key={i}
                bg={active ? 'active' : 'transparent'}
                color={active ? '#fff' : '#575e71'}
                fontSize="14px"
                onClick={() => {
                  setTab(s.value)
                }}
              >
                {t(s.label)}
              </CenterFlex>
            )
          })}
        </BetweenFlex>
      </CenterFlex>
      <Component />
    </Layout>
  )
}
