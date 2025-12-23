import React from 'react'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'
import styled from 'styled-components'
import { CenterFlex, StartFlex, ColumnFlex } from 'components/El'
import { useTranslation } from 'react-i18next'
import Balance from './Balance'
import Transfer from './Transfer'
import { useSelector } from 'react-redux'
import useStartBehavior from 'hooks/useStartBehavior'

const TabItem = styled(CenterFlex)`
  position: relative;
  color: ${({ active }) =>
    active ? ({ theme }) => theme.colors?.active || theme.active : '#6576a1'};
  border: ${({ active }) => (active ? `1px solid #5180F6` : 'none')};
  font-weight: ${({ active }) => (active ? 600 : 'normal')};
  cursor: pointer;
  background: ${({ active }) => (active ? '#E1F1FF' : '#F6F9FE')};
  border-radius: 8px;
`

const tabData = [
  {
    label: '余额购买',
    value: 'Balance'
  },
  {
    label: '转账购买',
    value: 'Transfer'
  }
]

const MAP = {
  Balance,
  Transfer
}

// 切换tab
const Tab = ({ tabIndex }) => {
  const { t } = useTranslation()
  const { isAuthenticated } = useSelector(state => state.user)
  const { startLogin } = useStartBehavior()
  return (
    <StartFlex
      style={{
        gap: '5px',
        borderRadius: '10px',
        margin: '10px 0',
        padding: '0 15px'
      }}
    >
      {tabData.map((s, i) => {
        const active = tabIndex === s.value
        return (
          <TabItem
            length={tabData.length}
            p="5px 0"
            key={i}
            active={active}
            onClick={() => {
              if (s.value !== 'Transfer' && !isAuthenticated) {
                startLogin()
              } else {
                navigate(
                  `/user/energy_rental?tabIndex=Bandwidth&type=${s.value}`
                )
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

const BandwidthRental = () => {
  const location = useLocation()
  const { type = 'Balance' } = parse(location.search)

  const Component = MAP?.[type] || Balance

  return (
    <ColumnFlex>
      <Tab tabIndex={type} />
      <Component />
    </ColumnFlex>
  )
}

export default BandwidthRental
