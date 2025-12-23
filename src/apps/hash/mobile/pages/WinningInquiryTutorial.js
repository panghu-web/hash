import React, { useState } from 'react'
import styled from 'styled-components'
import { CommonSpan } from '../components/Text'
import FillImg from '../components/Img'
import { Header } from '../components/Header'
import * as queryString from 'query-string'
import CenterFlex, { BetweenFlex } from '../components/Flex'
import { useTranslation } from 'react-i18next'

const IMAGES = {
  tronscan: require('../assets/img/teach/tronscan.jpg'),
  tokenview: require('../assets/img/teach/tokenview.jpg'),
  wallet: require('../assets/img/teach/wallet.jpg'),
  platform: require('../assets/img/teach/platform.jpg')
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: #f6f9ff;
`

const WinningInquiryTutorial = props => {
  const { t } = useTranslation()
  const { type } = queryString.parse(window.location.search)
  const list = [
    {
      value: 'tronscan',
      label: t('tronscan'),
      img: 'tronscan'
    },
    {
      value: 'tokenview',
      label: t('tokenview'),
      img: 'tokenview'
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
  const [tab, setTab] = useState(type || list[0].value)
  return (
    <Layout>
      <Header title={t('查询结果教程')} />
      <BetweenFlex height="40px" style={{ background: '#d9e6ff' }} mt="10px">
        {list.map((s, i) => {
          const active = s.value === tab
          return (
            <CenterFlex
              key={i}
              onClick={() => {
                setTab(s.value)
              }}
              style={{
                flex: '1',
                borderRadius: '8px 8px 0 0',
                overflow: 'hidden',
                background: active ? '#fff' : '#d9e6ff'
              }}
            >
              <CommonSpan fontSize="12px" color={active ? 'active' : '#555'}>
                {s.label}
              </CommonSpan>
            </CenterFlex>
          )
        })}
      </BetweenFlex>
      {tab === 'tronscan' && (
        <CenterFlex
          mt="10px"
          borderRadius="8px"
          bg="#E9F0FF"
          color="active"
          fontSize="12px"
          height="40px"
          onClick={() => {
            window._open('https://tronscan.io/#/', '_blank')
          }}
        >
          {t('进入tronscan.io查询')}
        </CenterFlex>
      )}
      {tab === 'tokenview' && (
        <CenterFlex
          mt="10px"
          borderRadius="8px"
          bg="#E9F0FF"
          color="active"
          fontSize="12px"
          height="40px"
          onClick={() => {
            window._open('https://tokenview.io', '_blank')
          }}
        >
          {t('进入tokenview.io查询')}
        </CenterFlex>
      )}
      <FillImg src={IMAGES[tab]} style={{ width: '100%' }} mt="10px" />
    </Layout>
  )
}

export default WinningInquiryTutorial
