import React from 'react'
import styled from 'styled-components'
import { CenterFlex, StartFlex, AroundFlex } from 'components/El'
import { useTranslation } from 'react-i18next'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'
import UserHeader from '../../../components/desktop/UserHeader'
import UserPageLayout from '../../../components/desktop/UserPageLayout'
// import RechargeLog from './RechargeLog'
import WithdrawalLog from './WithdrawalLog'
// import TeamDetails from './TeamDetails'
import ExchangeLog from './ExchangeLog'
// import EnvelopeLog from './EnvelopeLog'
import CommissionLog from './CommissionLog'
import TransferLog from './TransferLog'

const Layout = styled.div`
  position: relative;
  width: 100%;
  box-sizing: border-box;
  padding: 0 0 30px;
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
  // { label: '充值明细', value: 'recharge' },
  { label: '充提明细', value: 'withdrawal' },
  { label: '福利明细', value: 'commission' },
  { label: '互转明细', value: 'Transfer' },
  { label: '兑换明细', value: 'exchange' },
  // { label: '红包明细', value: 'envelope' }
]
const maps = {
  // recharge: RechargeLog,
  withdrawal: WithdrawalLog,
  // TeamDetails: TeamDetails,
  exchange: ExchangeLog,
  // envelope: EnvelopeLog,
  commission: CommissionLog,
  Transfer: TransferLog
}
const FundDetails = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { tabIndex = 'recharge' } = parse(location.search)
  const Component = maps[tabIndex]
  return (
    <UserPageLayout>
      <UserHeader title="账变明细" />
      <Layout>
        <StartFlex flexDirection="column" height="auto">
          <AroundFlex height="40px">
            {tabData.map((s, i) => {
              const active = tabIndex === s.value
              return (
                <TabItem
                  width="auto"
                  fontSize="14px"
                  key={i}
                  color={active ? 'active' : '#6576a1'}
                  style={{ cursor: 'pointer' }}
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
    </UserPageLayout>
  )
}
export default FundDetails
