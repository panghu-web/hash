import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import * as queryString from 'query-string'
import { useTranslation } from 'react-i18next'
import { Header } from 'components/Header'
import TabPage from 'components/Help/TabPage'
import { StartFlex, CenterFlex, Text, Img } from 'components/El'
import { FAIT_INFO } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 0 65px;
  overflow: hidden;
  background: #f6f9fe;
`

const Component = ({ item, channel }) => {
  return (
    <StartFlex height="auto" flexDirection="column" alignItems="flex-start">
      <Img
        src={require(`assets/fiat/${channel?.name}/${item.type}.jpg`)}
        width={'100%'}
        height="auto"
      />
    </StartFlex>
  )
}

const Bottom = ({ channel }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      height="60px"
      bg="#fff"
      maxWidth="500px"
      style={{ position: 'fixed', bottom: 0, zIndex: 4 }}
      boxShadow="0 0 12px 0 #cfdff0"
      padding="0 10px"
    >
      {channel?.name !== 'bopay' && (
        <CenterFlex
          width="48%"
          height="40px"
          borderRadius="8px"
          bg="#e1f1ff"
          mr="10px"
          onClick={() => {
            window._open(channel.download, '_blank')
          }}
        >
          <CurrencyIcon type={channel?.name} />
          <Text ml="4px" color="active" fontSize="14px">
            {t('下载')}
            {channel.alias}
          </Text>
        </CenterFlex>
      )}
      <CenterFlex
        width="48%"
        height="40px"
        borderRadius="8px"
        bg="active"
        color="white"
        fontSize="14px"
        onClick={() => {
          navigate('/user/recharge')
        }}
      >
        {t('立即充值')}
      </CenterFlex>
    </CenterFlex>
  )
}

const PaymentTutorial = props => {
  const { t } = useTranslation()
  const { type = 'download', channelName = 'bopay' } = queryString.parse(
    window.location.search
  )
  const channel = FAIT_INFO[channelName] || {}
  const list = [
    { alias: '下载教程', type: 'download' },
    { alias: `购买${channel?.unit}`, type: 'buy' },
    { alias: '充值教程', type: 'recharge' }
  ]
  if (channelName === 'bopay') {
    list.splice(0, 1)
  }
  const initTabIndex = list.findIndex(s => s.type === type)
  const [tabIndex, setTabIndex] = useState(
    initTabIndex !== -1 ? initTabIndex : 0
  )

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [tabIndex])
  return (
    <Layout>
      <Header title={`${channel.alias}${t('使用教程')}`} />
      <TabPage
        data={list}
        page={list.length}
        initialPage={tabIndex}
        tabBarFiled="alias"
        onChange={(tab, index) => {
          setTabIndex(index)
        }}
        renderContent={item => <Component item={item} channel={channel} />}
      />
      <Bottom channel={channel} />
    </Layout>
  )
}

export default PaymentTutorial
