import React, { useMemo } from 'react'
import styled from 'styled-components'
import { CenterFlex, StartFlex, ColumnFlex } from 'components/El'
import { Header } from 'components/Header'
// import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'
import Banner from './components/Banner'
import Energy from './Energy'
import Bandwidth from './Bandwidth'
import EnergyFetch from './components/Fetch'
import { useSelector } from 'react-redux'
import Loading from 'components/Loading'
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 0 80px 0;
  overflow: hidden;
  background: #f7f9ff;
`
const TabItem = styled(CenterFlex)`
  position: relative;
  color: ${({ active }) =>
    active ? ({ theme }) => theme.colors?.active || theme.active : '#6576a1'};
  border-bottom: ${({ active, theme }) =>
    active ? `2px solid ${theme.colors?.active || theme.active}` : 'none'};
  font-weight: ${({ active }) => (active ? 600 : 'normal')};
  cursor: pointer;
`

const tabData = [
  {
    label: '购买能量',
    value: 'Energy'
  },
  {
    label: '购买带宽',
    value: 'Bandwidth'
  }
]

const MAP = {
  Energy,
  Bandwidth
}

// 切换tab
const Tab = ({ tabIndex }) => {
  const { t } = useTranslation()
  const { isAuthenticated } = useSelector(state => state.user)
  return (
    <StartFlex
      margin="10px 0"
      p="0 15px"
      style={{
        borderBottom: '1px solid #e0e0e0'
      }}
    >
      {tabData.map((s, i) => {
        const active = tabIndex === s.value
        return (
          <TabItem
            p="5px 0"
            key={i}
            active={active}
            onClick={() => {
              if (!isAuthenticated) {
                navigate(
                  `/user/energy_rental?tabIndex=${s.value}&type=Transfer`
                )
              } else {
                navigate(`/user/energy_rental?tabIndex=${s.value}`)
              }
            }}
          >
            {t(s.label)}
          </TabItem>
        )
      })}
    </StartFlex>
  )
}
const EnvelopeCenter = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { tabIndex = 'Energy' } = parse(location.search)
  const Component = MAP[tabIndex]
  const { configLoading: loading } = useSelector(state => state.energy)
  const { isAuthenticated } = useSelector(state => state.user)

  return useMemo(() => {
    return (
      <Layout>
        <Header
          title={t('快速租赁')}
          right={<></>}
          handleClick={() => {
            if (!isAuthenticated) {
              navigate('/')
            } else {
              navigate('/user/home')
            }
          }}
        />
        <Banner />
        <ColumnFlex
          bg="#fff"
          style={{
            borderRadius: '10px',
            border: '1px solid #e0e0e0',
            boxShadow: '0px 0px 12px 0px #CFDFF0',
            maxWidth: '90%',
            margin: '-20px auto 0 auto',
            zIndex: 1,
            position: 'relative',
            width: 'auto'
          }}
        >
          <EnergyFetch />

          <Tab tabIndex={tabIndex} />
          {loading ? <Loading /> : <Component />}
        </ColumnFlex>
      </Layout>
    )
  }, [t, tabIndex, loading, isAuthenticated])
}
export default EnvelopeCenter
