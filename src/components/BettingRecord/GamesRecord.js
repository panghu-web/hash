import React from 'react'
import styled from 'styled-components'
import { Header } from 'components/Header'
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, AroundFlex } from 'components/El'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'
import TransferBetRecord from './TransferBetRecord'
import WebBetRecord from './WebBetRecord'

const tabData = [
  { label: '转账投注', value: 'transfer', filterHeight: '110px' },
  { label: '页面投注', value: 'web', filterHeight: '110px' }
]

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  box-sizing: border-box;
  padding: ${p => p.filterHeight} 0 60px;
  overflow: hidden;
  background: #f6f9fe;
`
const TabItem = styled(CenterFlex)`
  position: relative;
  ::before {
    content: '';
    height: 3px;
    width: 100%;
    background-color: ${p =>
      p.active ? p.theme.colors.active : 'transparent'};
    position: absolute;
    bottom: 0;
  }
`
const maps = {
  transfer: TransferBetRecord,
  web: WebBetRecord
}
const GamesTotalRecord = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { tabKey = 'transfer' } = parse(location.search)
  const Component = maps[tabKey]
  const filterHeight =
    tabData.find(s => s.value === tabKey)?.filterHeight || '110px'
  const gameItem = location?.state?.item || {}
  return (
    <Layout filterHeight={filterHeight}>
      <Header
        title={`${gameItem?.name}-${t('投注记录')}`}
        right={<CenterFlex width="20px" />}
      />
      <StartFlex
        flexDirection="column"
        bg="white"
        height="66px"
        maxWidth="500px"
        style={{
          position: 'fixed',
          top: '44px',
          zIndex: 1
        }}
      >
        <AroundFlex height="28px" borderBottom="1px solid #f6f9fe">
          {tabData.map((s, i) => {
            const active = s.value === tabKey
            return (
              <TabItem
                width="auto"
                fontSize="12px"
                key={i}
                color={active ? 'active' : '#6576a1'}
                active={active}
                onClick={() => {
                  navigate(`/gamesRecord?tabKey=${s.value}`, {
                    state: { item: gameItem }
                  })
                }}
              >
                {t(s.label)}
              </TabItem>
            )
          })}
        </AroundFlex>
      </StartFlex>
      <Component gameItem={gameItem} tabKey={tabKey} />
    </Layout>
  )
}
export default GamesTotalRecord
