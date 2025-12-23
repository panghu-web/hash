import React from 'react'
import styled from 'styled-components'
import { CenterFlex, StartFlex, ColumnFlex } from 'components/El'
// import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'
import Banner from 'components/EnergyRental/components/Banner'
import EnergyFetch from 'components/EnergyRental/components/Fetch'
import Bandwidth from './Bandwidth'
import UserHeader from 'apps/hash/desktop/components/desktop/UserHeader'
import UserPageLayout from 'apps/hash/desktop/components/desktop/UserPageLayout'
import { useSelector } from 'react-redux'
import Loading from 'components/Loading'
import Energy from './Energy'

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
    label: '能量租赁',
    value: 'Energy'
  },
  {
    label: '带宽租赁',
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
    <StartFlex margin="10px 0" p="0 15px">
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

  return (
    <UserPageLayout>
      <UserHeader title={t('能量租赁')} borderBottom="1px solid #e7ebf9" />

      <Banner />
      <ColumnFlex>
        <EnergyFetch />
        <Tab tabIndex={tabIndex} />
        {loading ? <Loading /> : <Component />}
      </ColumnFlex>
    </UserPageLayout>
  )
}
export default EnvelopeCenter
