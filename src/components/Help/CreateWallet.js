import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import * as queryString from 'query-string'
import { useTranslation } from 'react-i18next'
import { Header } from 'components/Header'
import TabPage from 'components/Help/TabPage'
import { StartFlex, CenterFlex, BetweenFlex, Text, Img } from 'components/El'
import { walltData } from 'data/home'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 0 65px;
  overflow: hidden;
  background: #f6f9fe;
`
const DownLoadWallet = ({ item }) => {
  const { t } = useTranslation()
  return (
    <BetweenFlex
      height="56px"
      bg="#fff"
      padding="0 10px"
      boxShadow="0 0 1px 0 #cfdff0"
      maxWidth="500px"
      style={{ position: 'fixed', top: '80px', zIndex: 1 }}
    >
      <Img
        src={require(`assets/wallet/logo/${item.type}.png`)}
        width="40px"
        height="40px"
      />
      <CenterFlex
        flexDirection="column"
        alignItems="flex-start"
        flex="1"
        ml="10px"
      >
        <Text color="#575e71" fontSize="14px">
          {t(item.alias)}
        </Text>
        <Text color="active" fontSize="12px" mt="3px">
          {t('加入地址簿 脱机存款更便捷')}
        </Text>
      </CenterFlex>
      <CenterFlex
        width="89px"
        height="36px"
        bg="active"
        borderRadius="18px"
        onClick={() => {
          window._open(item.download, '_blank')
        }}
      >
        <Img
          src={require(`assets/icons/save_white.png`)}
          width="12px"
          height="auto"
        />
        <Text color="white" fontSize="14px" ml="4px">
          {t('下载')}
        </Text>
      </CenterFlex>
    </BetweenFlex>
  )
}

const Component = ({ item }) => {
  return (
    <StartFlex
      height="auto"
      flexDirection="column"
      alignItems="flex-start"
      pt="56px"
    >
      <Img
        src={require(`assets/wallet/createWallet/${item.type}/1.jpg`)}
        width={'100%'}
        height="auto"
      />
      <Img
        src={require(`assets/wallet/createWallet/${item.type}/2.jpg`)}
        width={'100%'}
        height="auto"
      />
      <Img
        src={require(`assets/wallet/createWallet/${item.type}/3.jpg`)}
        width={'100%'}
        height="auto"
      />
      <Img
        src={require(`assets/wallet/createWallet/${item.type}/4.jpg`)}
        width={'100%'}
        height="auto"
      />
      <Img
        src={require(`assets/wallet/createWallet/${item.type}/5.jpg`)}
        width={'100%'}
        height="auto"
      />
      <Img
        src={require(`assets/wallet/createWallet/${item.type}/6.jpg`)}
        width={'100%'}
        height="auto"
      />
    </StartFlex>
  )
}

const Bottom = () => {
  const { t } = useTranslation()
  return (
    <BetweenFlex
      height="60px"
      bg="#fff"
      maxWidth="500px"
      style={{ position: 'fixed', bottom: 0, zIndex: 4 }}
      boxShadow="0 0 12px 0 #cfdff0"
      padding="0 10px"
    >
      <CenterFlex
        width="31%"
        height="40px"
        borderRadius="8px"
        bg="#e1f1ff"
        color="active"
        fontSize="14px"
        onClick={() => {
          navigate('/help/add_address_book')
        }}
      >
        {t('如何添加地址薄')}
      </CenterFlex>
      <CenterFlex
        width="31%"
        height="40px"
        borderRadius="8px"
        bg="#e1f1ff"
        color="active"
        fontSize="14px"
        onClick={() => {
          navigate('/help/recharge')
        }}
      >
        {t('充值教程')}
      </CenterFlex>
      <CenterFlex
        width="31%"
        height="40px"
        borderRadius="8px"
        bg="active"
        color="white"
        fontSize="14px"
        onClick={() => {
          navigate('/user/recharge')
        }}
      >
        {t('去充值')}
      </CenterFlex>
    </BetweenFlex>
  )
}

const CreateWallet = props => {
  const { t } = useTranslation()
  const initTabIndex = walltData.findIndex(
    s => s.type === queryString.parse(window.location.search).type
  )
  const [tabIndex, setTabIndex] = useState(
    initTabIndex !== -1 ? initTabIndex : 0
  )
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [tabIndex])
  return (
    <Layout>
      <Header title={t('如何钱包教程')} />
      <TabPage
        data={walltData}
        initialPage={tabIndex}
        tabBarFiled="alias"
        onChange={(tab, index) => {
          setTabIndex(index)
        }}
        renderContent={item => <Component item={item} />}
      />
      <DownLoadWallet item={walltData[tabIndex]} />
      <Bottom />
    </Layout>
  )
}

export default CreateWallet
