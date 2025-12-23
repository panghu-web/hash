import React from 'react'
import styled from 'styled-components'
import { CenterFlex, AroundFlex } from 'components/El'
import { Header } from 'components/Header'
// import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import EnvelopeForm from './components/EnvelopeForm'
import Transfer from './components/Transfer'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'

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
`

const tabData = [
  {
    label: '发红包',
    value: 'EnvelopeForm'
  },
  {
    label: '转账',
    value: 'Transfer'
  }
]

const MAP = {
  EnvelopeForm,
  Transfer
}

const EnvelopeCenter = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { tabIndex = 'EnvelopeForm' } = parse(location.search)
  const Component = MAP[tabIndex]
  return (
    <Layout>
      <Header title={t('红包中心')} />
      <AroundFlex
        height="40px"
        bg="white"
        style={{ position: 'fixed', top: '44px', zIndex: 1, maxWidth: '500px' }}
      >
        {tabData.map((s, i) => {
          const active = tabIndex === s.value
          return (
            <TabItem
              width="auto"
              fontSize="14px"
              key={i}
              color={active ? 'active' : '#6576a1'}
              active={active}
              onClick={() => {
                navigate(`/user/envelope?tabIndex=${s.value}`, {
                  replace: true
                })
              }}
            >
              {t(s.label)}
            </TabItem>
          )
        })}
      </AroundFlex>
      <Component />
    </Layout>
  )
}
export default EnvelopeCenter
