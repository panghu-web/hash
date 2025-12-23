import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import FillImg from '../../components/Img'
import * as queryString from 'query-string'
import CenterFlex, { StartFlex } from '../../components/Flex'
import { useTranslation } from 'react-i18next'
import { TitleTop } from '../../../../../components/Header'

const importAll = r => {
  const images = {}
  r.keys().forEach((item, index) => {
    images[item.replace('./', '')] = r(item)
  })
  return images
}

const IMAGES = {
  tronscan: importAll(
    require.context(
      '../../assets/img/help/WinningInquiryTutorial/tronscan',
      false,
      /\.(png|jpe?g|svg)$/
    )
  ),
  tokenview: importAll(
    require.context(
      '../../assets/img/help/WinningInquiryTutorial/tokenview',
      false,
      /\.(png|jpe?g|svg)$/
    )
  ),
  wallet: importAll(
    require.context(
      '../../assets/img/help/WinningInquiryTutorial/wallet',
      false,
      /\.(png|jpe?g|svg)$/
    )
  ),
  platform: importAll(
    require.context(
      '../../assets/img/help/WinningInquiryTutorial/platform',
      false,
      /\.(png|jpe?g|svg)$/
    )
  )
}

const TUTORIAL_TEXT = {
  tronscan: [
    `手机访问波场官方区块链浏览器“<a href='https://tronscan.io'>https://tronscan.io</a>”，在搜索框输入您的钱包地址；`,
    `下图搜索结果中，红框内的就是您的地址`,
    `向上滑动页面，即可看到“交易记录”，随意点击任意一条交易记录中的“区块数值”，即可查看交易详情`,
    `在下图区块详情中，红框内就是区块哈希值`
  ],
  tokenview: [
    `手机访问波场官方区块链浏览器“<a href='https://tokenview.io/'>https://tokenview.io/</a>”，在搜索框输入您的钱包地址；`,
    `点击您的钱包地址`,
    `随意点击任意一笔交易`,
    `在交易信息中点击“所在块数值”`,
    `下图红框中，便是哈希值开奖结果`
  ],
  wallet: [
    `以“比特派钱包”为例，打开“比特派钱包”，点击“USDT-TRC20(TRX20)”或“TRX”`,
    `点击“任一交易记录”`,
    `点击右上角“菜单”`,
    `选择“在<a href='tronscan.io'>tronscanio</a>查看”或“在<a href='tokenview.com'>tokenview.com</a>查看”`,
    `<a href='tronscan.io'>tronscanio</a>查看`,
    `在<a href='tokenview.com'>tokenview.com</a>查看`
  ],
  platform: [
    `平台内随意进入任一游戏；`,
    `输入您的钱包地址，点击“一键查询”`,
    `点击“任一开奖结果”`,
    `点击“在<a href='tronscan.io'>tronscan.io</a>查看”或“在<a href='tokenview.com'>tokenview.com</a>查看”`,
    `以下便是哈希值开奖结果`
  ]
}

const Layout = styled.div`
  position: relative;
  min-height: 750px;
  max-height: 850px;
  box-sizing: border-box;
  padding: 20px;
  overflow: hidden;
  background: #fff;
`

const WinningInquiryTutorial = props => {
  const { t } = useTranslation()
  const { type } = queryString.parse(window.location.search)
  const list = [
    {
      value: 'tronscan',
      label: t('tronscan.io'),
      img: 'tronscan',
      bottomButton: t('进入 tronscan.io 查询'),
      url: 'https://tronscan.io/#/'
    },
    {
      value: 'tokenview',
      label: t('tokenview.com'),
      img: 'tokenview',
      bottomButton: t('进入 tokenview.com 查询'),
      url: 'https://tokenview.io'
    },
    {
      value: 'wallet',
      label: t('钱包查询'),
      img: 'wallet'
    },
    {
      value: 'platform',
      label: t('本站查询'),
      img: 'platform'
    }
  ]
  const [tab, setTab] = useState(list.find(s => s.value === type) || list[0])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [tab])
  return (
    <Layout>
      <TitleTop
        titleTop={'帮助中心'}
        link={'/help/home'}
        title={'查询教程'}
        style={{ marginBottom: '0px' }}
      />
      <div style={{ width: '500px', margin: '0 auto', position: 'relative' }}>
        <StartFlex
          flexWrap="wrap"
          bg="#fff"
          fontSize="16px"
          style={{
            alignItems: 'flex-start',
            padding: '0 10px',
            height: '34px',
            width: '100%'
          }}
        >
          {list.map((s, i) => {
            const active = s.value === tab.value
            return (
              <CenterFlex
                key={i}
                height="34px"
                width="25%"
                // borderRa
                color={active ? '#4080FF' : '#575e71'}
                style={{
                  borderBottom: active ? '2px solid  #4080FF' : 'none',
                  marginBottom: '45px'
                }}
                onClick={() => {
                  setTab(s)
                }}
              >
                {s.label}
              </CenterFlex>
            )
          })}
        </StartFlex>
        <div style={{ height: '650px', overflowY: 'auto' }}>
          <CenterFlex
            color="#333"
            fontSize="16px"
            fontWeight="bold"
            height="30px"
          >
            {tab.label}
            {t('教程')}
          </CenterFlex>
          {TUTORIAL_TEXT[tab.img].map((text, i) => {
            return (
              <div key={`${tab.img}-${i}`}>
                {text && (
                  <div>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: `${i + 1}、${t(text)}`
                      }}
                    />
                  </div>
                )}
                <FillImg
                  src={IMAGES[tab.img][`${i + 1}.jpg`]}
                  style={{ width: '100%' }}
                  mt="10px"
                />
              </div>
            )
          })}
          {!!tab.bottomButton && (
            <CenterFlex
              color="#fff"
              fontSize="16px"
              height="50px"
              width="100%"
              bg="active"
              style={{
                position: 'absolute',
                bottom: '-19px',
                left: '0',
                zIndex: 4,
                borderRadius: '8px'
              }}
              onClick={() => {
                window._open(tab.url, '_blank')
              }}
            >
              {tab.bottomButton}
            </CenterFlex>
          )}
        </div>
      </div>
    </Layout>
  )
}

export default WinningInquiryTutorial
