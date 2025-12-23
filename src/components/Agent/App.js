import React from 'react'
import styled from 'styled-components'
import { CenterFlex, AroundFlex } from 'components/El'
import { Header } from 'components/Header'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import Share from './Share'
import MyCommission from './MyCommission'
import Performance from './Performance'
import AgentIntroduce from './AgentIntroduce'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'
import Currency from 'components/Currency'

const MAP = {
  MyCommission,
  Performance,
  AgentIntroduce
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 84px 0 60px;
  overflow: hidden;
  background: #f7f9ff;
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

const tabData = [
  {
    label: '我的佣金',
    value: 'MyCommission'
  },
  {
    label: '业绩查询',
    value: 'Performance'
  },
  {
    label: '代理介绍',
    value: 'AgentIntroduce'
  }
]

const Agent = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { tabIndex = '0' } = parse(location.search)
  const Component = MAP[tabData[tabIndex]?.value]
  const { isAuthenticated } = useSelector(state => state.user)
  return (
    <Layout>
      <Header
        title={t('推广代理')}
        right={
          <CenterFlex width="auto" height="auto">
            {isAuthenticated ? (
              <Currency />
            ) : (
              <CenterFlex
                width="80px"
                bg="active"
                color="#fff"
                fontSize="12px"
                borderRadius="8px"
                height="26px"
                onClick={() => {
                  startLogin()
                }}
              >
                {t('成为代理')}
              </CenterFlex>
            )}
          </CenterFlex>
        }
      />
      <AroundFlex
        height="40px"
        bg="white"
        style={{ position: 'fixed', top: '44px', zIndex: 1, maxWidth: '500px' }}
      >
        {tabData.map((s, i) => {
          const active = Number(tabIndex) === i
          return (
            <TabItem
              width="auto"
              fontSize="14px"
              key={i}
              color={active ? 'active' : '#6576a1'}
              active={active}
              onClick={() => {
                if (!isAuthenticated && i !== 2) {
                  startLogin()
                  return
                }
                navigate(`/promote?tabIndex=${i}`)
              }}
            >
              {t(s.label)}
            </TabItem>
          )
        })}
      </AroundFlex>
      <Component />
      <Share />
    </Layout>
  )
}
export default Agent
