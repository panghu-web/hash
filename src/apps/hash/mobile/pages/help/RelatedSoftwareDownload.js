import React from 'react'
import styled from 'styled-components'
import { Header } from '../../components/Header'
import { useTranslation } from 'react-i18next'
import CenterFlex, { StartFlex, BetweenFlex } from '../../components/Flex'
import { navigate } from '@reach/router'
import { walltData } from 'data/home'
import { useSelector } from 'react-redux'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: #fff;
`
const Item = ({ name, url, link, rText, urllink, mt = '0' }) => {
  return (
    <BetweenFlex mt={mt}>
      <CenterFlex
        height="40px"
        borderRadius="8px"
        bg="active"
        fontSize="12px"
        color="#fff"
        style={{
          boxShadow: '3px 5px 4px rgb(64 128 255 / 35%)'
        }}
        onClick={() => {
          window._open(url, '_blank')
        }}
      >
        {name}
      </CenterFlex>
      <CenterFlex
        width="120px"
        height="40px"
        ml="10px"
        fontSize="12px"
        color="active"
        borderRadius="8px"
        border="1px solid #91b6ff"
        onClick={() => {
          link ? navigate(link) : window._open(urllink, '_blank')
        }}
      >
        {rText}
      </CenterFlex>
    </BetweenFlex>
  )
}

const RelatedSoftwareDownload = props => {
  const { t } = useTranslation()
  const list = [...walltData]
  const { bot_url } = useSelector(state => state.hash)
  return (
    <Layout>
      <StartFlex height="40px" fontSize="14px" color="#333">
        {t('官方推荐钱包：')}
      </StartFlex>
      {list.map((s, i) => (
        <Item
          key={i}
          name={t(s.alias + '钱包')}
          url={s.download}
          link={`/help/wallet_tutorial?type=${s.type}`}
          rText={t('查看教程')}
          mt={i === 0 ? '0' : '10px'}
        />
      ))}
      <StartFlex height="40px" fontSize="14px" color="#333">
        {t('其他下载：')}
      </StartFlex>
      <Item
        name={t('纸飞机Telegram')}
        url={'https://telegram.org/'}
        urllink={bot_url}
        rText={t('绑定机器人')}
      />
      <CenterFlex
        mt="10px"
        height="40px"
        fontSize="12px"
        color="active"
        borderRadius="8px"
        border="1px solid #91b6ff"
        onClick={() => {
          window._open('https://t.me/v6hash/27', '_blank')
        }}
      >
        {t('机器人投注教程')}
      </CenterFlex>
      <Header title={t('相关软件下载')} />
      <StartFlex height="40px" fontSize="14px" color="#333">
        {t('VPN软件推荐：')}
      </StartFlex>
      <Item
        name={t('顺丰VPN')}
        url={'https://usu92.com/'}
        link={'/help/wallet_tutorial?type=sfvpn'}
        rText={t('查看教程')}
      />
    </Layout>
  )
}

export default RelatedSoftwareDownload
