import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import * as queryString from 'query-string'
import { useTranslation } from 'react-i18next'
import { TitleTop } from 'components/Header'
import { StartFlex, CenterFlex, BetweenFlex, Text, Img } from 'components/El'
import { walltData } from 'data/home'
import TabPage from './TabPage'

const Layout = styled.div`
  position: relative;
  min-height: 750px;
  box-sizing: border-box;
  padding: 20px;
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
      style={{ position: 'absolute', top: '87px', left: '0' }}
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
      flexDirection="column"
      alignItems="flex-start"
      pt="56px"
      height="514px"
      style={{ overflowY: 'auto' }}
    >
      <Img
        src={require(`assets/wallet/addressBook/${item.type}/1.jpg`)}
        width={'100%'}
        height="auto"
      />
      <Img
        src={require(`assets/wallet/addressBook/${item.type}/2.jpg`)}
        width={'100%'}
        height="auto"
      />
      <Img
        src={require(`assets/wallet/addressBook/${item.type}/3.jpg`)}
        width={'100%'}
        height="auto"
      />
      <Img
        src={require(`assets/wallet/addressBook/${item.type}/4.jpg`)}
        width={'100%'}
        height="auto"
      />
      <Img
        src={require(`assets/wallet/addressBook/${item.type}/5.jpg`)}
        width={'100%'}
        height="auto"
      />
      <Img
        src={require(`assets/wallet/addressBook/${item.type}/6.jpg`)}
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
      maxWidth="500px"
      style={{ position: 'absolute', bottom: '-19px', zIndex: 4 }}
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
          navigate('/help/create_wallet')
        }}
      >
        {t('创建钱包')}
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

const AddAddressBook = props => {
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
      <TitleTop
        titleTop={'帮助中心'}
        link={'/help/home'}
        title={'如何添加到地址簿教程'}
        style={{ marginBottom: '0px' }}
      />
      <div style={{ width: '404px', margin: '0 auto', position: 'relative' }}>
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
      </div>
    </Layout>
  )
}

export default AddAddressBook
