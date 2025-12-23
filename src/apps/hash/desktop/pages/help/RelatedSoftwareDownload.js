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
import { walltData, exchangeWalltData } from 'data/home'
import * as queryString from 'query-string'
import CONFIG from 'config'
import { QRCodeSVG } from 'qrcode.react'
import { t } from 'i18next'
import { TitleTopBorder } from '../../../../../components/Header'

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
  ai: require('../../assets/img/help/app1.png')
}

const Layout = styled.div`
  position: relative;
  min-height: 750px;
  box-sizing: border-box;
  padding: 20px;
  overflow: hidden;
`
const BorderWrap = styled.div`
  width: 249px;
  border: 1px solid #e7ebf9;
  border-radius: 10px;
`
const QrcodeBlock = ({ link, size = 128, img }) => {
  return (
    <div>
      <QRCodeSVG
        value={link}
        size={size}
        errorCorrectionLevel="H" // 容错级别设置为最高
        imageSettings={{
          src: img,
          x: undefined,
          y: undefined,
          height: 32,
          width: 32,
          excavate: true
        }}
      />
      {/*<CenterFlex*/}
      {/*  style={{*/}
      {/*    border: '1px solid #5180f6',*/}
      {/*    borderRadius: '8px',*/}
      {/*    padding: '8px',*/}
      {/*    gap: '10px',*/}
      {/*    margin: '20px 0'*/}
      {/*  }}*/}
      {/*>*/}
      {/*  <img src={IMAGES.android} alt="" />*/}
      {/*  <Text color={'#5180f6'} fontSize={'18px'} onClick={()=>{*/}
      {/*    navigate('/install')*/}
      {/*  }}>*/}
      {/*    APP下载*/}
      {/*  </Text>*/}
      {/*</CenterFlex>*/}
    </div>
  )
}
const Guan = ({
  link,
  icon,
  title,
  install_text = '无需下载,手机扫码访问',
  isCommponent,
  img,
  handleClick,
  smIcon = null
}) => {
  return (
    <BorderWrap>
      <CenterFlex flexDirection="column" padding="15px 0">
        <CenterFlex width={'auto'}>
          <Img src={icon} height="30px" width={'auto'} />
          <CenterFlex flexDirection="column" ml={'10px'}>
            <Text>{title}</Text>
          </CenterFlex>
        </CenterFlex>
        <div style={{ marginBottom: '30px' }} />
        <CenterFlex>
          {img ? (
            <img src={img} alt="" height="auto" width={'190px'} />
          ) : (
            <QrcodeBlock link={link} size={186} img={smIcon || icon} />
          )}
        </CenterFlex>

        <div style={{ marginBottom: '30px' }} />
        {isCommponent ? (
          <>{install_text}</>
        ) : (
          <Button
            width="auto"
            padding="0 20px"
            bg="active"
            color="#fff"
            fontSize="14px"
            onClick={e => {
              if (handleClick) {
                handleClick()
                return
              }
              // e.stopPropagation()
              if (install_text === '点击下载') {
                window._open(link, '_blank')
              }
              // window._open(s.download, '_blank')
            }}
          >
            {t(install_text)}
          </Button>
        )}
      </CenterFlex>
    </BorderWrap>
  )
}

const GuanQrcode = () => {
  const {
    ai_quantified_short_links,
    ai_quantifies_long_links,
    pc_app_download_link
  } = useSelector(state => state.hash)

  console.log('pc_app_download_link', pc_app_download_link)
  return (
    <CenterFlex width={'auto'} style={{ gap: '20px', marginTop: '30px' }}>
      <Guan
        icon={IMAGES.ai}
        title={'AI量化工具'}
        link={ai_quantified_short_links}
        isCommponent={true}
        install_text={
          <BetweenFlex height="auto" style={{ gap: '10px' }} padding="0 10px">
            <Button
              color="#fff"
              bg="active"
              onClick={() => window._open(ai_quantified_short_links, '_blank')}
            >
              线路1
            </Button>
            <Button
              color="#fff"
              bg="active"
              onClick={() => window._open(ai_quantifies_long_links, '_blank')}
            >
              线路2
            </Button>
          </BetweenFlex>
        }
      />
      {/* <Guan
        icon={CONFIG.logo}
        title={`${CONFIG.site_name}电脑挂机软件`}
        link={on_hook_software_download_link}
        install_text="点击下载"
        img={CONFIG.m_logo}
        handleClick={() => {
          funDownload(
            on_hook_software_download_link,
            `${CONFIG.site_name}电脑挂机软件`
          )
        }}
      /> */}

      <Guan
        icon={CONFIG.logo}
        smIcon={CONFIG.m_logo}
        title={`${CONFIG.site_name}娱乐手机APP`}
        link={pc_app_download_link}
        install_text="无需下载,手机扫码访问"
      />
    </CenterFlex>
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
      style={{ width: '482px', margin: '0 auto' }}
    >
      <Text color="#575e71" lineHeight="20px">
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
      style={{ width: '482px', margin: '0 auto' }}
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
      style={{ width: '482px', margin: '0 auto' }}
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
    value: 'guan'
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
  exchange: Exchange,
  guan: GuanQrcode,
  other: Other
}

export default () => {
  const { t } = useTranslation()
  const initTab =
    tabData.find(
      s => s.value === queryString.parse(window.location.search)?.tab
    )?.value || 'guan'
  const [tab, setTab] = useState(initTab)
  const Component = MAP[tab]
  return (
    <Layout>
      <TitleTopBorder titleTop="下载中心" />
      <div style={{ margin: '0 0 20px 0' }} />
      <CenterFlex
        bg="#fff"
        padding="0 10px 5px"
        style={{ width: '600px', margin: '0 auto' }}
        height="auto"
      >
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
                fontSize="16px"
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
