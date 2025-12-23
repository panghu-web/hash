import React, { useEffect, useMemo } from 'react'
import styled from 'styled-components'
import { CenterFlex } from 'components/El'
import { Header } from 'components/Header'
import { AuthConsumer } from 'helpers/AuthContext'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import Currency from 'components/Currency'
import Investment from './Investment'
import PageTab from './components/PageTab'
import Links from './Links'
import Salary from './Salary'
import OpenAccount from './OpenAccount'
import RealtimeDesc from './Salary/RealtimeDesc'
import DailySettlementDesc from './Salary/DailySettlementDesc'
import {
  fetchAgentCommissionFeeConfs,
  fetchHashAgentCommissionFeeConfs,
  fetchRealtimeRate
} from 'slices/agent'
import { Toast } from 'antd-mobile'
import Commission from './Commission'
import MyTeam from './MyTeam'
import AgencyDividend from './AgencyDividend'
import LotteryShare from './Salary/LotteryShare'
import useStartBehavior from 'hooks/useStartBehavior'
const MAP = {
  Investment,
  Salary,
  Links,
  OpenAccount,
  RealtimeDesc,
  DailySettlementDesc,
  Commission,
  MyTeam,
  AgencyDividend,
  LotteryShare
}
const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: ${p => p.paddingTop} 0 60px;
  overflow: hidden;
  background: #f7f9ff;
`

const Agent = () => {
  const { t } = useTranslation()
  const { is_merchant } = useSelector(state => state.user)
  const { real_rate, rate } = useSelector(state => state.agent)
  const location = useLocation()
  const {
    tabIndex = real_rate ? 'MyTeam' : is_merchant ? 'MyTeam' : 'Salary'
  } = parse(location.search)

  const tabData = useMemo(
    () => [
      {
        label: '我的团队',
        value: 'MyTeam',
        showTab: true,
        paddingTop: '84px'
      },
      ...(is_merchant
        ? [
            {
              label: '代理分红',
              value: 'AgencyDividend',
              showTab: true,
              paddingTop: '84px'
            }
          ]
        : []),
      ...(rate?.lott_real_rate >= 0.02
        ? [
            {
              label: '彩票占成',
              value: 'LotteryShare',
              showTab: true,
              paddingTop: '84px'
            }
          ]
        : []),
      {
        label: '链接管理',
        value: 'Links',
        showTab: true,
        paddingTop: '84px'
      },
      {
        label: '开户中心',
        value: 'OpenAccount',
        showTab: true,
        paddingTop: '84px'
      },
      {
        label: '实时工资说明',
        value: 'RealtimeDesc',
        paddingTop: '44px',
        title: '实时工资说明'
      },
      {
        label: '日结工资说明',
        value: 'DailySettlementDesc',
        paddingTop: '44px',
        title: '日结工资说明'
      }
    ],
    [is_merchant, rate.lott_real_rate]
  )

  const item = tabData?.find(s => s.value === tabIndex) || tabData[0]

  const { value, paddingTop, showTab = false, title = '推广代理' } = item

  const Component = MAP[value]

  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchAgentCommissionFeeConfs()).catch(error => {
      error && Toast.fail(error?.message, 1.5)
    })
    dispatch(fetchHashAgentCommissionFeeConfs()).catch(error => {
      error && Toast.fail(error?.message, 1.5)
    })
    dispatch(fetchRealtimeRate()).catch(error => {
      error && Toast.fail(error?.message, 1.5)
    })
  }, [dispatch])

  return (
    <Layout paddingTop={paddingTop}>
      <Header
        title={t(title)}
        right={
          <CenterFlex width="auto" height="auto">
            <Currency />
          </CenterFlex>
        }
      />
      {showTab && (
        <PageTab data={tabData.filter(s => s.showTab)} tabIndex={tabIndex} />
      )}
      <Component />
    </Layout>
  )
}


export default () => {
  const { startLogin } = useStartBehavior()
  return (
    <AuthConsumer>
      {({ isAuthenticated }) =>
        isAuthenticated ? <Agent /> : startLogin()
      }
    </AuthConsumer>
  )
}
