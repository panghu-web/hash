import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'
import { CenterFlex, Text } from 'components/El'
import EnvelopeForm from './components/EnvelopeForm'
import EnvelopeRecord from './components/EnvelopeRecord'
import Transfer from './components/Transfer'
import UserHeader from '../../../components/desktop/UserHeader'
import UserPageLayout from '../../../components/desktop/UserPageLayout'
import CommissionRecord from './components/CommissionRecord'

const TabItem = styled(CenterFlex)`
  position: relative;
`

const tabData = [
  {
    label: '发红包',
    value: 'EnvelopeForm',
    sub_label: '我的红包记录',
    to: '/user/envelope?tabIndex=EnvelopeRecord'
  },
  {
    label: '转账',
    value: 'Transfer',
    sub_label: '我的转账记录',
    to: '/user/envelope?tabIndex=CommissionRecord'
    // to: '/user/fund_details?tabIndex=Transfer'
  },
  {
    label: '我的红包记录',
    value: 'EnvelopeRecord',
    sub_label: '返回发红包',
    to: '/user/envelope?tabIndex=EnvelopeForm'
  },
  {
    label: '我的转账记录',
    value: 'CommissionRecord',
    sub_label: '返回转账',
    to: '/user/envelope?tabIndex=Transfer'
  }
]

const MAP = {
  EnvelopeForm,
  EnvelopeRecord,
  Transfer,
  CommissionRecord
}

const EnvelopeCenter = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { tabIndex = 'EnvelopeForm' } = parse(location.search)
  const tab = tabData.find(s => s.value === tabIndex) || tabData[0]
  const tabDataFilter = tabData.filter(s => ['EnvelopeForm', 'Transfer'].includes(s.value))
  const Component = MAP[tabIndex]
  return (
    <UserPageLayout>
      <UserHeader
        title={tab.label}
        right={
          <Text
            color="active"
            fontSize="12px"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              navigate(tab?.to)
            }}
          >
            {tab?.sub_label}
          </Text>
        }
      />
      <CenterFlex height="auto" borderTop="1px solid #e7ebf9"></CenterFlex>
      {['EnvelopeForm', 'Transfer'].includes(tab.value) && (
        <CenterFlex height="44px">
          {tabDataFilter.map((s, i) => {
            const active = tabIndex === s.value
            return (
              <TabItem
                width="auto"
                margin="0 50px"
                fontSize="14px"
                borderBottom={`3px solid ${active ? '#5180f6' : 'transparent'}`}
                key={i}
                color={active ? 'active' : '#6576a1'}
                active={active}
                style={{
                  cursor: 'pointer'
                }}
                onClick={() => {
                  navigate(`/user/envelope?tabIndex=${s.value}`)
                }}
              >
                {t(s.label)}
              </TabItem>
            )
          })}
        </CenterFlex>
      )}
      
       <Component />
    </UserPageLayout>
  )
}
export default EnvelopeCenter
