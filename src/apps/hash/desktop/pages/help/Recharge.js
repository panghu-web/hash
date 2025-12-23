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
  .am-tabs {
    padding-top: 0 !important;
  }
`
const IMAGES = {
  bitpie: [
    require('../../assets/img/help/recharge/bitpie/1.jpg'),
    require('../../assets/img/help/recharge/bitpie/2.jpg'),
    require('../../assets/img/help/recharge/bitpie/3.jpg')
    // require('../../assets/img/help/recharge/bitpie/4.jpg'),
    // require('../../assets/img/help/recharge/bitpie/5.jpg'),
    // require('../../assets/img/help/recharge/bitpie/6.jpg')
  ],
  imToken: [
    require('../../assets/img/help/recharge/imToken/1.jpg'),
    require('../../assets/img/help/recharge/imToken/2.jpg'),
    require('../../assets/img/help/recharge/imToken/3.jpg')
    // require('../../assets/img/help/recharge/imToken/4.jpg'),
    // require('../../assets/img/help/recharge/imToken/5.jpg'),
    // require('../../assets/img/help/recharge/imToken/6.jpg')
  ],
  okx: [
    require('../../assets/img/help/recharge/okx/1.jpg'),
    require('../../assets/img/help/recharge/okx/2.jpg'),
    require('../../assets/img/help/recharge/okx/3.jpg')
    // require('../../assets/img/help/recharge/okx/4.jpg'),
    // require('../../assets/img/help/recharge/okx/5.jpg'),
    // require('../../assets/img/help/recharge/okx/6.jpg')
  ],
  ownbit: [
    require('../../assets/img/help/recharge/ownbit/1.jpg'),
    require('../../assets/img/help/recharge/ownbit/2.jpg'),
    require('../../assets/img/help/recharge/ownbit/3.jpg')
    // require('../../assets/img/help/recharge/ownbit/4.jpg'),
    // require('../../assets/img/help/recharge/ownbit/5.jpg'),
    // require('../../assets/img/help/recharge/ownbit/6.jpg')
  ],
  tronlink: [
    require('../../assets/img/help/recharge/tronlink/1.jpg'),
    require('../../assets/img/help/recharge/tronlink/2.jpg'),
    require('../../assets/img/help/recharge/tronlink/3.jpg')
    // require('../../assets/img/help/recharge/tronlink/4.jpg'),
    // require('../../assets/img/help/recharge/tronlink/5.jpg'),
    // require('../../assets/img/help/recharge/tronlink/6.jpg'),
    // require('../../assets/img/help/recharge/tronlink/7.jpg')
  ],
  trust: [
    require('../../assets/img/help/recharge/trust/1.jpg'),
    require('../../assets/img/help/recharge/trust/2.jpg'),
    require('../../assets/img/help/recharge/trust/3.jpg')
    // require('../../assets/img/help/recharge/trust/4.jpg'),
    // require('../../assets/img/help/recharge/trust/5.jpg'),
    // require('../../assets/img/help/recharge/trust/6.jpg')
  ]
}

const DownLoadWallet = ({ item }) => {
  const { t } = useTranslation()
  return (
    <BetweenFlex
      height="56px"
      bg="#fff"
      padding="0 10px"
      boxShadow="0 0 1px 0 #cfdff0"
      maxWidth="600px"
      style={{ position: 'absolute', top: '50px', left: '0' }}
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
      height="100%"
      style={{ overflowY: 'auto' }}
      flexDirection="column"
      alignItems="flex-start"
      pt="56px"
    >
      {IMAGES[item.type].map(item => (
        <Img key={item} src={item} width="100%" height="auto" />
      ))}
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
          navigate('/help/add_address_book')
        }}
      >
        {t('添加地址簿')}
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

const Recharge = props => {
  const initTabIndex = walltData.findIndex(
    s => s.type === Number(queryString.parse(window.location.search).type)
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
        title={'充值教程'}
        style={{ marginBottom: '0px' }}
      />
      <div style={{ width: '600px', margin: '0 auto', position: 'relative' }}>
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

export default Recharge
