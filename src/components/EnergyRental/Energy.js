import React, { useMemo } from 'react'
import styled from 'styled-components'
import { CenterFlex, StartFlex, ColumnFlex, Text } from 'components/El'
// import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import Balance from './Balance'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'
import Intelligent from './Intelligent'
import Transfer from './Transfer'
import Activation from './Activation'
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
    label: '智能购买',
    value: 'Intelligent'
  },
  {
    label: '转账购买',
    value: 'Transfer'
  },
  {
    label: '激活地址',
    value: 'Activation'
  }
]

const MAP = {
  Balance,
  Intelligent,
  Transfer,
  Activation
}

// 切换tab
const Tab = ({ type }) => {
  const { t } = useTranslation()
  const { isAuthenticated } = useSelector(state => state.user)
  const { startLogin } = useStartBehavior()
  return (
    <ColumnFlex
      padding="0 10px 0"
      style={{
        gap: '10px'
      }}
    >
      <StartFlex>
        <Text fontSize="14px" color="#575E71" fontWeight="600">
          {t('购买方式')}
        </Text>
      </StartFlex>
      <StartFlex
        style={{
          gap: '5px'
        }}
      >
        {tabData.map((s, i) => {
          const active = type === s.value
          return (
            <TabItem
              p="5px 0"
              key={i}
              active={active}
              onClick={() => {
                if (s.value !== 'Transfer' && !isAuthenticated) {
                  startLogin()
                } else {
                  navigate(
                    `/user/energy_rental?tabIndex=Energy&type=${s.value}`
                  )
                }
              }}
            >
              {t(s.label)}
            </TabItem>
          )
        })}
      </StartFlex>
    </ColumnFlex>
  )
}
const Energy = () => {
  const location = useLocation()
  const { type = 'Balance' } = parse(location.search)
  const Component = MAP[type]
  return useMemo(() => {
    return (
      <>
        <Tab type={type} />
        <Component />
      </>
    )
  }, [type])
}
export default Energy
