import React from 'react'
import styled from 'styled-components'
import { CenterFlex, StartFlex, AroundFlex } from 'components/El'
import { Header } from 'components/Header'
import { useTranslation } from 'react-i18next'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'
// import RechargeLog from './RechargeLog'
import WithdrawalLog from './WithdrawalLog'
import CommissionLog from './CommissionLog'
import ExchangeLog from './ExchangeLog'
import TransferLog from './TransferLog'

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
//tab
const tabData = [
  { label: '提现明细', value: 'withdrawal', filterHeight: '142px' },
  { label: '福利明细', value: 'commission', filterHeight: '142px' },
  { label: '兑换明细', value: 'exchange', filterHeight: '142px' },
  { label: '互转明细', value: 'Transfer', filterHeight: '142px' }
]
const maps = {
  withdrawal: WithdrawalLog,
  commission: CommissionLog,
  exchange: ExchangeLog,
  TransferLog: TransferLog
}
const FundDetails = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { tabIndex = 'recharge' } = parse(location.search)
  const Component = maps[tabIndex]
  const filterHeight = tabData[tabIndex]?.filterHeight || '110px'
  return (
    <Layout filterHeight={filterHeight}>
      <Header
        title={`${t('账变明细')}`}
        isCurrencyShow={false}
        isFiltersShow={true}
      />
      <StartFlex
        flexDirection="column"
        bg="white"
        height="66px"
        style={{
          position: 'fixed',
          top: '44px',
          maxWidth: '500px',
          zIndex: 1
        }}
      >
        <AroundFlex height="28px" borderBottom="1px solid #f6f9fe">
          {tabData.map((s, i) => {
            const active = tabIndex === s.vaue
            return (
              <TabItem
                width="auto"
                fontSize="12px"
                key={i}
                color={active ? 'active' : '#6576a1'}
                active={active}
                onClick={() => {
                  navigate(`/user/fund_details?tabIndex=${s.value}`)
                }}
              >
                {t(s.label)}
              </TabItem>
            )
          })}
        </AroundFlex>
      </StartFlex>
      <Component />
    </Layout>
  )
}
export default FundDetails
